import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination.dto.js';

/**
 * Filters for GET /whatsapp/messages. They must be declared here: the global
 * ValidationPipe uses forbidNonWhitelisted, so an undeclared query field
 * (even one read with a separate @Query('name')) fails the request with 400.
 */
export class ListMessagesQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Only messages in this conversation' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  conversationId?: string;

  @ApiPropertyOptional({ description: 'Only messages with this contact' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  channelIdentityId?: string;
}
