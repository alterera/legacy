import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuditService } from '../../audit/audit.service.js';
import type { WhatsAppConversationRepository } from '../infrastructure/persistence/whatsapp-conversation.repository.js';
import type { WhatsAppMessageRepository } from '../infrastructure/persistence/whatsapp-message.repository.js';
import { ConversationService } from './conversation.service.js';
import type { SendMessageService } from './send-message.service.js';

const user = { id: 'user-1', email: 'agent@alterera.net' };
const conversation = {
  id: 'conv-1',
  unreadCount: 3,
  channelIdentity: { waId: '919876543210' },
};

describe('ConversationService', () => {
  let conversations: Record<string, ReturnType<typeof vi.fn>>;
  let messages: Record<string, ReturnType<typeof vi.fn>>;
  let sender: { send: ReturnType<typeof vi.fn> };
  let audit: { log: ReturnType<typeof vi.fn> };
  let service: ConversationService;

  beforeEach(() => {
    conversations = {
      findById: vi.fn().mockResolvedValue(conversation),
      findMany: vi.fn().mockResolvedValue([]),
      count: vi.fn().mockResolvedValue(0),
      update: vi.fn().mockResolvedValue(conversation),
    };
    messages = {
      findLastInbound: vi.fn().mockResolvedValue({ createdAt: new Date() }),
    };
    sender = {
      send: vi.fn().mockResolvedValue({ id: 'msg-1', status: 'sent' }),
    };
    audit = { log: vi.fn().mockResolvedValue(undefined) };
    service = new ConversationService(
      conversations as unknown as WhatsAppConversationRepository,
      messages as unknown as WhatsAppMessageRepository,
      sender as unknown as SendMessageService,
      audit as unknown as AuditService,
    );
  });

  describe('sendMessage', () => {
    it('sends text inside the 24-hour window to the conversation contact', async () => {
      const result = await service.sendMessage(
        'conv-1',
        { type: 'text', body: '  Hello!  ' },
        user,
        'idem-1',
      );

      expect(result).toEqual({ id: 'msg-1', status: 'sent' });
      expect(sender.send).toHaveBeenCalledWith(
        expect.objectContaining({ to: '919876543210', type: 'text', body: 'Hello!' }),
        'idem-1',
        { sentBy: user },
      );
      expect(conversations.update).toHaveBeenCalledWith('conv-1', { unreadCount: 0 });
      expect(audit.log).toHaveBeenCalledWith(
        expect.objectContaining({ userId: 'user-1', action: 'whatsapp.message.send' }),
      );
    });

    it('refuses text once the window has closed', async () => {
      messages.findLastInbound.mockResolvedValue({
        createdAt: new Date(Date.now() - 25 * 60 * 60 * 1000),
      });

      await expect(
        service.sendMessage('conv-1', { type: 'text', body: 'Hi' }, user),
      ).rejects.toBeInstanceOf(UnprocessableEntityException);
      expect(sender.send).not.toHaveBeenCalled();
    });

    it('refuses text when the customer has never written', async () => {
      messages.findLastInbound.mockResolvedValue(null);

      await expect(
        service.sendMessage('conv-1', { type: 'text', body: 'Hi' }, user),
      ).rejects.toBeInstanceOf(UnprocessableEntityException);
    });

    it('allows templates outside the window', async () => {
      messages.findLastInbound.mockResolvedValue(null);

      await service.sendMessage(
        'conv-1',
        { type: 'template', templateName: 'hello_world', language: 'en_US' },
        user,
      );

      expect(messages.findLastInbound).not.toHaveBeenCalled();
      expect(sender.send).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'template',
          templateName: 'hello_world',
          language: 'en_US',
        }),
        undefined,
        { sentBy: user },
      );
    });

    it('returns 404 for an unknown conversation', async () => {
      conversations.findById.mockResolvedValue(null);

      await expect(
        service.sendMessage('missing', { type: 'text', body: 'Hi' }, user),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  it('adds the messaging window to a conversation', async () => {
    const result = await service.findById('conv-1');
    expect(result.messagingWindow.isOpen).toBe(true);
  });

  it('marks a conversation as read', async () => {
    await service.markRead('conv-1');
    expect(conversations.update).toHaveBeenCalledWith('conv-1', { unreadCount: 0 });
  });

  it('filters the list by status, unread and search', async () => {
    await service.list({ page: 2, limit: 10, status: 'open', unread: true, search: ' ravi ' });

    const [skip, take, where] = conversations.findMany.mock.calls[0];
    expect(skip).toBe(10);
    expect(take).toBe(10);
    expect(where).toMatchObject({ status: 'open', unreadCount: { gt: 0 } });
    expect(where.OR).toContainEqual({
      channelIdentity: { profileName: { contains: 'ravi', mode: 'insensitive' } },
    });
    expect(conversations.count).toHaveBeenCalledWith(where);
  });
});
