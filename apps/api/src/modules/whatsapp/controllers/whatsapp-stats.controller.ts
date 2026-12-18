import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator.js';
import { StatsService } from '../application/stats.service.js';
import { StatsOverviewQueryDto } from '../dto/stats-overview-query.dto.js';

@ApiTags('whatsapp-stats')
@ApiBearerAuth()
@Controller('whatsapp/stats')
export class WhatsAppStatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('overview')
  @Roles('viewer', 'operator', 'admin', 'super_admin')
  @ApiOperation({
    summary:
      'Dashboard numbers: open and unread chats, today, the last 7 days and chats that need a reply',
  })
  async overview(@Query() query: StatsOverviewQueryDto) {
    const data = await this.statsService.overview(query.tz);
    return { data };
  }
}
