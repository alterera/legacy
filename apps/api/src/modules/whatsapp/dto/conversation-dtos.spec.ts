import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from 'vitest';
import { ListConversationsQueryDto } from './list-conversations-query.dto.js';
import { SendConversationMessageDto } from './send-conversation-message.dto.js';

// Mirrors the global ValidationPipe in main.ts.
const transformOptions = { enableImplicitConversion: true };

describe('ListConversationsQueryDto', () => {
  it.each([
    ['true', true],
    ['false', false],
    ['1', true],
  ])('reads unread=%s as %s', async (raw, expected) => {
    const dto = plainToInstance(ListConversationsQueryDto, { unread: raw }, transformOptions);
    expect(await validate(dto)).toHaveLength(0);
    expect(dto.unread).toBe(expected);
  });

  it('rejects an unknown status', async () => {
    const dto = plainToInstance(ListConversationsQueryDto, { status: 'deleted' }, transformOptions);
    expect(await validate(dto)).not.toHaveLength(0);
  });
});

describe('SendConversationMessageDto', () => {
  async function errorsFor(plain: object) {
    const dto = plainToInstance(SendConversationMessageDto, plain);
    return (await validate(dto)).map((error) => error.property);
  }

  it('requires a body for text', async () => {
    expect(await errorsFor({ type: 'text' })).toEqual(['body']);
    expect(await errorsFor({ type: 'text', body: 'Hi' })).toEqual([]);
  });

  it('requires a template name and language for templates', async () => {
    expect(await errorsFor({ type: 'template' })).toEqual(['templateName', 'language']);
    expect(
      await errorsFor({ type: 'template', templateName: 'hello_world', language: 'en_US' }),
    ).toEqual([]);
  });

  it('only accepts text and template', async () => {
    expect(await errorsFor({ type: 'image', body: 'x' })).toContain('type');
  });
});
