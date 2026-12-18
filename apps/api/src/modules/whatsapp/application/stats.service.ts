import { BadRequestException, Injectable } from '@nestjs/common';
import { MessageDirection } from '../domain/enums/message-direction.enum.js';
import { MessageStatus } from '../domain/enums/message-status.enum.js';
import { DEFAULT_STATS_TIME_ZONE } from '../dto/stats-overview-query.dto.js';
import { WhatsAppStatsRepository } from '../infrastructure/persistence/whatsapp-stats.repository.js';
import {
  dayKey,
  isValidTimeZone,
  lastDayKeys,
} from './utils/day-buckets.util.js';

const SERIES_DAYS = 7;
const NEEDS_REPLY_LIMIT = 5;

export interface MessageRow {
  direction: string;
  status: string;
  createdAt: Date;
}

export interface DaySeriesPoint {
  date: string;
  inbound: number;
  outbound: number;
}

@Injectable()
export class StatsService {
  constructor(private readonly statsRepository: WhatsAppStatsRepository) {}

  async overview(timeZone = DEFAULT_STATS_TIME_ZONE, now = new Date()) {
    if (!isValidTimeZone(timeZone)) {
      throw new BadRequestException(`Unknown time zone: ${timeZone}`);
    }

    // One extra day covers any time zone offset; rows are then bucketed by
    // their local calendar day and anything outside the window is dropped.
    const since = new Date(now.getTime() - (SERIES_DAYS + 1) * 86_400_000);

    const [open, unread, rows, needsReply, templates] = await Promise.all([
      this.statsRepository.countConversations('open'),
      this.statsRepository.unreadTotals(),
      this.statsRepository.messagesSince(since),
      this.statsRepository.latestUnreadConversations(NEEDS_REPLY_LIMIT),
      this.statsRepository.templateTotals(),
    ]);

    const summary = summarizeMessages(rows, timeZone, now);

    return {
      timeZone,
      generatedAt: now.toISOString(),
      conversations: {
        open,
        unread: unread.conversations,
        unreadMessages: unread.messages,
      },
      ...summary,
      needsReply,
      templates,
    };
  }
}

/** Pure aggregation, kept separate so it can be tested without a database. */
export function summarizeMessages(
  rows: MessageRow[],
  timeZone: string,
  now: Date,
) {
  const keys = lastDayKeys(SERIES_DAYS, timeZone, now);
  const todayKey = keys[keys.length - 1];
  const buckets = new Map<string, DaySeriesPoint>(
    keys.map((date) => [date, { date, inbound: 0, outbound: 0 }]),
  );

  let sent = 0;
  let received = 0;
  let delivered = 0;
  let failed = 0;
  let todaySent = 0;
  let todayReceived = 0;

  for (const row of rows) {
    const key = dayKey(row.createdAt, timeZone);
    const bucket = buckets.get(key);
    if (!bucket) continue;

    if (row.direction === MessageDirection.INBOUND) {
      bucket.inbound++;
      received++;
      if (key === todayKey) todayReceived++;
      continue;
    }

    bucket.outbound++;
    sent++;
    if (key === todayKey) todaySent++;
    if (
      row.status === MessageStatus.DELIVERED ||
      row.status === MessageStatus.READ
    ) {
      delivered++;
    } else if (row.status === MessageStatus.FAILED) {
      failed++;
    }
  }

  // Pending and just-sent messages haven't reached a final state yet, so the
  // rate is delivered out of those that have.
  const settled = delivered + failed;

  return {
    today: { sent: todaySent, received: todayReceived },
    last7Days: {
      sent,
      received,
      delivered,
      failed,
      deliveryRate: settled > 0 ? delivered / settled : null,
    },
    series: [...buckets.values()],
  };
}
