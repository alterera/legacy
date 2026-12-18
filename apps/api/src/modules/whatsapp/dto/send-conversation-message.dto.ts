import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { TemplateComponentDto } from './send-message.dto.js';

export const CONVERSATION_MESSAGE_TYPES = ['text', 'template'] as const;

/** A staff reply in an existing conversation; the recipient comes from it. */
export class SendConversationMessageDto {
  @ApiProperty({ enum: CONVERSATION_MESSAGE_TYPES, example: 'text' })
  @IsIn(CONVERSATION_MESSAGE_TYPES)
  type!: (typeof CONVERSATION_MESSAGE_TYPES)[number];

  @ApiPropertyOptional({ description: 'Required for text messages' })
  @ValidateIf((dto: SendConversationMessageDto) => dto.type === 'text')
  @IsString()
  @IsNotEmpty()
  @MaxLength(4096)
  body?: string;

  @ApiPropertyOptional({ description: 'Required for template messages' })
  @ValidateIf((dto: SendConversationMessageDto) => dto.type === 'template')
  @IsString()
  @IsNotEmpty()
  templateName?: string;

  @ApiPropertyOptional({
    example: 'en',
    description: 'Required for template messages',
  })
  @ValidateIf((dto: SendConversationMessageDto) => dto.type === 'template')
  @IsString()
  @IsNotEmpty()
  language?: string;

  @ApiPropertyOptional({ type: [TemplateComponentDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplateComponentDto)
  components?: TemplateComponentDto[];
}
