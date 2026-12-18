import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination.dto.js';

export const CONVERSATION_STATUSES = ['open', 'closed', 'archived'] as const;

export class ListConversationsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'Matches contact name, phone number or last message',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @ApiPropertyOptional({ enum: CONVERSATION_STATUSES })
  @IsOptional()
  @IsIn(CONVERSATION_STATUSES)
  status?: (typeof CONVERSATION_STATUSES)[number];

  @ApiPropertyOptional({ description: 'Only conversations with unread messages' })
  @IsOptional()
  // Read the raw query value: implicit conversion would turn "false" into true.
  @Transform(({ obj, key }: { obj: Record<string, unknown>; key: string }) => {
    const raw = obj[key];
    return raw === true || raw === 'true' || raw === '1';
  })
  @IsBoolean()
  unread?: boolean;
}
