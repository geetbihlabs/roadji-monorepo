import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { EarningsService } from './earnings.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('earnings')
export class EarningsController {
  constructor(private earningsService: EarningsService) {}

  @Get('host')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  findByHost(@CurrentUser('sub') hostId: string, @Query() query: any) {
    return this.earningsService.findByHost(hostId, query);
  }

  @Get('host/summary')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  getHostSummary(@CurrentUser('sub') hostId: string) {
    return this.earningsService.getSummary(hostId);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  getAdminSummary() {
    return this.earningsService.getAdminSummary();
  }

  @Post(':id/credit')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  credit(@Param('id') id: string) {
    return this.earningsService.credit(id);
  }
}
