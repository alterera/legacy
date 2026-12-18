import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../database/prisma.service.js';

@Injectable()
export class WhatsAppStatsRepository {
  constructor(private readonly prisma: PrismaService) {}

  countConversations(status?: string) {
    return this.prisma.whatsAppConversation.count({
      where: status ? { status } : {},
    });
  }

  async unreadTotals() {
    const result = await this.prisma.whatsAppConversation.aggregate({
      where: { unreadCount: { gt: 0 } },
      _count: { _all: true },
      _sum: { unreadCount: true },
    });
    return {
      conversations: result._count._all,
      messages: result._sum.unreadCount ?? 0,
    };
  }

  /** Only the columns needed to bucket messages by day, direction and status. */
  messagesSince(since: Date) {
    return this.prisma.whatsAppMessage.findMany({
      where: { createdAt: { gte: since } },
      select: { direction: true, status: true, createdAt: true },
    });
  }

  latestUnreadConversations(take: number) {
    return this.prisma.whatsAppConversation.findMany({
      where: { unreadCount: { gt: 0 } },
      orderBy: { lastMessageAt: { sort: 'desc', nulls: 'last' } },
      take,
      include: { channelIdentity: true },
    });
  }

  async templateTotals() {
    const [total, approved] = await Promise.all([
      this.prisma.whatsAppTemplate.count(),
      this.prisma.whatsAppTemplate.count({ where: { status: 'APPROVED' } }),
    ]);
    return { total, approved };
  }
}
