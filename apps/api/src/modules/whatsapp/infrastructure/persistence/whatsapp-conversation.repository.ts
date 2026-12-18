import { Injectable } from '@nestjs/common';
import type { Prisma } from '../../../../generated/prisma/client.js';
import { PrismaService } from '../../../../database/prisma.service.js';

@Injectable()
export class WhatsAppConversationRepository {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.whatsAppConversation.findUnique({
      where: { id },
      include: {
        channelIdentity: true,
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });
  }

  findMany(
    skip: number,
    take: number,
    where: Prisma.WhatsAppConversationWhereInput = {},
  ) {
    return this.prisma.whatsAppConversation.findMany({
      where,
      skip,
      take,
      // Postgres sorts NULLs first in DESC order; keep empty conversations last.
      orderBy: [
        { lastMessageAt: { sort: 'desc', nulls: 'last' } },
        { createdAt: 'desc' },
      ],
      include: { channelIdentity: true },
    });
  }

  count(where: Prisma.WhatsAppConversationWhereInput = {}) {
    return this.prisma.whatsAppConversation.count({ where });
  }

  findOrCreate(channelIdentityId: string, phoneNumberId: string) {
    return this.prisma.whatsAppConversation.upsert({
      where: {
        channelIdentityId_phoneNumberId: {
          channelIdentityId,
          phoneNumberId,
        },
      },
      create: {
        channelIdentityId,
        phoneNumberId,
      },
      update: {},
    });
  }

  update(
    id: string,
    data: {
      status?: string;
      lastMessageAt?: Date;
      lastMessagePreview?: string;
      unreadCount?: number;
    },
  ) {
    return this.prisma.whatsAppConversation.update({
      where: { id },
      data,
    });
  }
}
