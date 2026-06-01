import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('bookings')
export class BookingsController {
  constructor(private bookingsService: BookingsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @Roles('CUSTOMER')
  create(@Body() createDto: CreateBookingDto, @CurrentUser('sub') customerId: string) {
    return this.bookingsService.create(createDto, customerId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @Roles('CUSTOMER')
  findByCustomer(@CurrentUser('sub') customerId: string) {
    return this.bookingsService.findByCustomer(customerId);
  }

  @Get('host')
  @UseGuards(JwtAuthGuard)
  @Roles('HOST')
  findByHost(@CurrentUser('sub') hostId: string) {
    return this.bookingsService.findByHost(hostId);
  }

  @Get('all')
  @UseGuards(JwtAuthGuard)
  @Roles('ADMIN')
  findAll(@Query() query: any) {
    return this.bookingsService.findAll(query);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findById(@Param('id') id: string) {
    return this.bookingsService.findById(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  @Roles('HOST', 'ADMIN')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @CurrentUser() user: any,
  ) {
    return this.bookingsService.updateStatus(id, status, user.sub, user.role);
  }

  @Post(':id/confirm-payment')
  @UseGuards(JwtAuthGuard)
  confirmPayment(
    @Param('id') id: string,
    @Body('razorpayOrderId') razorpayOrderId: string,
    @Body('razorpayPaymentId') razorpayPaymentId: string,
  ) {
    return this.bookingsService.confirmPayment(id, razorpayOrderId, razorpayPaymentId);
  }

  @Post(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @Roles('CUSTOMER')
  cancel(@Param('id') id: string, @CurrentUser('sub') customerId: string) {
    return this.bookingsService.cancel(id, customerId);
  }
}
