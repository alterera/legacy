import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { AuditService } from '../../audit/audit.service.js';
import type { Prisma } from '../../../generated/prisma/client.js';
import { MessageType } from '../domain/enums/message-type.enum.js';
import type { ListConversationsQueryDto } from '../dto/list-conversations-query.dto.js';
import type { SendConversationMessageDto } from '../dto/send-conversation-message.dto.js';
import type { SendMessageDto } from '../dto/send-message.dto.js';
import { WhatsAppConversationRepository } from '../infrastructure/persistence/whatsapp-conversation.repository.js';
import { WhatsAppMessageRepository } from '../infrastructure/persistence/whatsapp-message.repository.js';
import { SendMessageService } from './send-message.service.js';
import { getMessagingWindow } from './utils/messaging-window.util.js';

export interface StaffUser {
  id: string;
  email: string;
}

@Injectable()
export class ConversationService {
  constructor(
    private readonly conversationRepository: WhatsAppConversationRepository,
    private readonly messageRepository: WhatsAppMessageRepository,
    private readonly sendMessageService: SendMessageService,
    private readonly auditService: AuditService,
  ) {}

  async list(query: ListConversationsQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;
    const where = this.buildWhere(query);

    const [items, total] = await Promise.all([
      this.conversationRepository.findMany(skip, limit, where),
      this.conversationRepository.count(where),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findById(id: string) {
    const conversation = await this.getOrThrow(id);
    const messagingWindow = await this.getWindow(id);
    return { ...conversation, messagingWindow };
  }

  async updateStatus(id: string, status: string) {
    await this.getOrThrow(id);
    return this.conversationRepository.update(id, { status });
  }

  async markRead(id: string) {
    await this.getOrThrow(id);
    return this.conversationRepository.update(id, { unreadCount: 0 });
  }

  /**
   * Sends a staff reply to the conversation's contact. Free-form text is only
   * allowed inside the 24-hour customer service window; templates always are.
   */
  async sendMessage(
    id: string,
    dto: SendConversationMessageDto,
    user: StaffUser,
    idempotencyKey?: string,
  ) {
    const conversation = await this.getOrThrow(id);

    if (dto.type === 'text') {
      const window = await this.getWindow(id);
      if (!window.isOpen) {
        throw new UnprocessableEntityException(
          'The 24-hour customer service window is closed. Send an approved template instead.',
        );
      }
    }

    const sendDto = {
      to: conversation.channelIdentity.waId,
      type: dto.type === 'text' ? MessageType.TEXT : MessageType.TEMPLATE,
      body: dto.body?.trim(),
      templateName: dto.templateName,
      language: dto.language,
      components: dto.components,
    } satisfies Partial<SendMessageDto> as SendMessageDto;

    const message = await this.sendMessageService.send(
      sendDto,
      idempotencyKey,
      { sentBy: { id: user.id, email: user.email } },
    );

    // Replying means the staff member has seen the chat.
    await this.conversationRepository.update(id, { unreadCount: 0 });

    await this.auditService.log({
      userId: user.id,
      action: 'whatsapp.message.send',
      resource: `whatsapp_conversation:${id}`,
      metadata: {
        messageId: message.id,
        type: dto.type,
        templateName: dto.templateName,
        status: message.status,
      },
    });

    return message;
  }

  private async getOrThrow(id: string) {
    const conversation = await this.conversationRepository.findById(id);
    if (!conversation) {
      throw new NotFoundException('Conversation not found');
    }
    return conversation;
  }

  private async getWindow(conversationId: string) {
    const lastInbound =
      await this.messageRepository.findLastInbound(conversationId);
    return getMessagingWindow(lastInbound?.createdAt);
  }

  private buildWhere(
    query: ListConversationsQueryDto,
  ): Prisma.WhatsAppConversationWhereInput {
    const where: Prisma.WhatsAppConversationWhereInput = {};

    if (query.status) {
      where.status = query.status;
    }
    if (query.unread) {
      where.unreadCount = { gt: 0 };
    }

    const search = query.search?.trim();
    if (search) {
      where.OR = [
        {
          channelIdentity: {
            profileName: { contains: search, mode: 'insensitive' },
          },
        },
        { channelIdentity: { phoneNumber: { contains: search } } },
        { channelIdentity: { waId: { contains: search } } },
        { lastMessagePreview: { contains: search, mode: 'insensitive' } },
      ];
    }

    return where;
  }
}
