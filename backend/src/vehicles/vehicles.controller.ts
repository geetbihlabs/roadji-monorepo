import { Controller, Get, Post, Patch, Delete, Body, Query, Param, UseGuards } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('vehicles')
export class VehiclesController {
  constructor(private vehiclesService: VehiclesService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.vehiclesService.findAll(query);
  }

  @Get('featured')
  getFeatured(@Query('limit') limit?: number) {
    return this.vehiclesService.getFeatured(limit);
  }

  @Get('host/my')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  getMyVehicles(@CurrentUser('sub') hostId: string) {
    return this.vehiclesService.findByHost(hostId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.vehiclesService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  create(@Body() createDto: CreateVehicleDto, @CurrentUser('sub') hostId: string) {
    return this.vehiclesService.create(createDto, hostId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  update(@Param('id') id: string, @Body() updateDto: UpdateVehicleDto, @CurrentUser('sub') hostId: string) {
    return this.vehiclesService.update(id, updateDto, hostId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('HOST')
  delete(@Param('id') id: string, @CurrentUser('sub') hostId: string) {
    return this.vehiclesService.delete(id, hostId);
  }
}
