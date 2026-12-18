import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from 'vitest';
import { ListMessagesQueryDto } from './list-messages-query.dto.js';

// Same options as the global ValidationPipe in main.ts.
const transformOptions = { enableImplicitConversion: true };
const validatorOptions = { whitelist: true, forbidNonWhitelisted: true };

describe('ListMessagesQueryDto', () => {
  it('accepts the conversation filter the inbox sends', async () => {
    const dto = plainToInstance(
      ListMessagesQueryDto,
      { conversationId: '1b2c3d4e-0000-4000-8000-000000000000', limit: '100' },
      transformOptions,
    );
    expect(await validate(dto, validatorOptions)).toHaveLength(0);
    expect(dto.limit).toBe(100);
    expect(dto.conversationId).toBe('1b2c3d4e-0000-4000-8000-000000000000');
  });

  it('still rejects fields it does not declare', async () => {
    const dto = plainToInstance(ListMessagesQueryDto, { foo: 'bar' }, transformOptions);
    expect(await validate(dto, validatorOptions)).not.toHaveLength(0);
  });
});
