import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export const DEFAULT_STATS_TIME_ZONE = 'Asia/Kolkata';

export class StatsOverviewQueryDto {
  @ApiPropertyOptional({
    example: DEFAULT_STATS_TIME_ZONE,
    description: 'IANA time zone that decides where "today" and each day start',
  })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  tz?: string;
}
