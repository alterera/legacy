import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { WhatsAppStatsRepository } from '../infrastructure/persistence/whatsapp-stats.repository.js';
import { StatsService, summarizeMessages } from './stats.service.js';

const now = new Date('2026-12-18T06:00:00Z'); // 11:30 in India

describe('summarizeMessages', () => {
  it('buckets by local day and computes today, totals and delivery rate', () => {
    const rows = [
      // Today in India
      { direction: 'inbound', status: 'delivered', createdAt: new Date('2026-12-18T01:00:00Z') },
      { direction: 'outbound', status: 'read', createdAt: new Date('2026-12-18T02:00:00Z') },
      { direction: 'outbound', status: 'sent', createdAt: new Date('2026-12-18T03:00:00Z') },
      // 2026-12-17 20:00 UTC is 2026-12-18 01:30 in India, so also today
      { direction: 'outbound', status: 'failed', createdAt: new Date('2026-12-17T20:00:00Z') },
      // Yesterday
      { direction: 'inbound', status: 'delivered', createdAt: new Date('2026-12-17T10:00:00Z') },
      { direction: 'outbound', status: 'delivered', createdAt: new Date('2026-12-17T11:00:00Z') },
      // Older than 7 days: ignored
      { direction: 'outbound', status: 'failed', createdAt: new Date('2026-12-11T10:00:00Z') },
    ];

    const result = summarizeMessages(rows, 'Asia/Kolkata', now);

    expect(result.today).toEqual({ sent: 3, received: 1 });
    expect(result.last7Days).toEqual({
      sent: 4,
      received: 2,
      delivered: 2,
      failed: 1,
      deliveryRate: 2 / 3,
    });
    expect(result.series).toHaveLength(7);
    expect(result.series[0].date).toBe('2026-12-12');
    expect(result.series.at(-1)).toEqual({ date: '2026-12-18', inbound: 1, outbound: 3 });
    expect(result.series.at(-2)).toEqual({ date: '2026-12-17', inbound: 1, outbound: 1 });
  });

  it('has no delivery rate when nothing has settled yet', () => {
    const rows = [
      { direction: 'outbound', status: 'pending', createdAt: new Date('2026-12-18T02:00:00Z') },
    ];
    expect(summarizeMessages(rows, 'UTC', now).last7Days.deliveryRate).toBeNull();
  });
});

describe('StatsService.overview', () => {
  function makeService() {
    const repository = {
      countConversations: vi.fn().mockResolvedValue(4),
      unreadTotals: vi.fn().mockResolvedValue({ conversations: 2, messages: 5 }),
      messagesSince: vi.fn().mockResolvedValue([]),
      latestUnreadConversations: vi.fn().mockResolvedValue([{ id: 'c1' }]),
      templateTotals: vi.fn().mockResolvedValue({ total: 3, approved: 2 }),
    };
    return {
      repository,
      service: new StatsService(repository as unknown as WhatsAppStatsRepository),
    };
  }

  it('combines the repository numbers', async () => {
    const { service, repository } = makeService();
    const result = await service.overview('Asia/Kolkata', now);

    expect(repository.countConversations).toHaveBeenCalledWith('open');
    expect(result.conversations).toEqual({ open: 4, unread: 2, unreadMessages: 5 });
    expect(result.needsReply).toEqual([{ id: 'c1' }]);
    expect(result.templates).toEqual({ total: 3, approved: 2 });
    expect(result.timeZone).toBe('Asia/Kolkata');
  });

  it('rejects an unknown time zone', async () => {
    const { service } = makeService();
    await expect(service.overview('Mars/Olympus', now)).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
