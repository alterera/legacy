import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CurrentUser } from '../../../common/decorators/current-user.decorator.js';
import { Roles } from '../../../common/decorators/roles.decorator.js';
import {
  ConversationService,
  type StaffUser,
} from '../application/conversation.service.js';
import { ListConversationsQueryDto } from '../dto/list-conversations-query.dto.js';
import { SendConversationMessageDto } from '../dto/send-conversation-message.dto.js';
import { UpdateConversationDto } from '../dto/update-conversation.dto.js';

@ApiTags('whatsapp-conversations')
@ApiBearerAuth()
@Controller('whatsapp/conversations')
export class WhatsAppConversationsController {
  constructor(private readonly conversationService: ConversationService) {}

  @Get()
  @Roles('viewer', 'operator', 'admin', 'super_admin')
  @ApiOperation({ summary: 'List WhatsApp conversations' })
  async list(@Query() query: ListConversationsQueryDto) {
    return this.conversationService.list(query);
  }

  @Get(':id')
  @Roles('viewer', 'operator', 'admin', 'super_admin')
  @ApiOperation({
    summary: 'Get WhatsApp conversation by ID, with its 24-hour window state',
  })
  async findById(@Param('id') id: string) {
    const data = await this.conversationService.findById(id);
    return { data };
  }

  @Patch(':id')
  @Roles('operator', 'admin', 'super_admin')
  @ApiOperation({ summary: 'Update conversation status' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateConversationDto,
  ) {
    const data = await this.conversationService.updateStatus(id, dto.status);
    return { data };
  }

  @Post(':id/messages')
  @Roles('operator', 'admin', 'super_admin')
  @ApiHeader({
    name: 'Idempotency-Key',
    required: false,
    description: 'Prevents duplicate sends when a request is retried',
  })
  @ApiOperation({
    summary: 'Reply in a conversation as the logged-in staff member',
    description:
      'Text is allowed only within 24 hours of the last inbound message (422 otherwise); templates are always allowed.',
  })
  async sendMessage(
    @Param('id') id: string,
    @Body() dto: SendConversationMessageDto,
    @CurrentUser() user: StaffUser,
    @Headers('idempotency-key') idempotencyKey?: string,
  ) {
    const data = await this.conversationService.sendMessage(
      id,
      dto,
      user,
      idempotencyKey,
    );
    return { data };
  }

  @Post(':id/read')
  @HttpCode(200)
  @Roles('viewer', 'operator', 'admin', 'super_admin')
  @ApiOperation({ summary: 'Mark a conversation as read' })
  async markRead(@Param('id') id: string) {
    const data = await this.conversationService.markRead(id);
    return { data };
  }
}
