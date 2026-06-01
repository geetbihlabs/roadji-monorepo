import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Booking } from './schemas/booking.schema';
import { Vehicle } from '../vehicles/schemas/vehicle.schema';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name) private bookingModel: Model<Booking>,
    @InjectModel(Vehicle.name) private vehicleModel: Model<Vehicle>,
  ) {}

  async create(createDto: CreateBookingDto, customerId: string) {
    const vehicle = await this.vehicleModel.findById(createDto.vehicleId);
    if (!vehicle) throw new NotFoundException('Vehicle not found');

    const startDate = new Date(createDto.startDate);
    const endDate = new Date(createDto.endDate);
    if (startDate >= endDate) throw new BadRequestException('End date must be after start date');

    const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) || 1;
    const basePrice = vehicle.pricePerDay * totalDays;
    const platformFee = Math.round(basePrice * 0.10);
    const totalPrice = basePrice + platformFee;

    const booking = new this.bookingModel({
      vehicleId: vehicle._id,
      customerId,
      hostId: vehicle.hostId,
      startDate,
      endDate,
      startTime: createDto.startTime,
      endTime: createDto.endTime,
      pickupLocation: createDto.pickupLocation,
      dropLocation: createDto.endLocation,
      totalDays,
      basePrice,
      platformFee,
      totalPrice,
      status: 'pending',
      paymentStatus: 'pending',
    });
    return booking.save();
  }

  async findByCustomer(customerId: string) {
    return this.bookingModel
      .find({ customerId })
      .populate('vehicleId')
      .sort({ createdAt: -1 });
  }

  async findByHost(hostId: string) {
    return this.bookingModel
      .find({ hostId })
      .populate('vehicleId')
      .populate('customerId', 'name email phone avatar')
      .sort({ createdAt: -1 });
  }

  async findById(id: string) {
    const booking = await this.bookingModel
      .findById(id)
      .populate('vehicleId')
      .populate('customerId', 'name email phone avatar')
      .populate('hostId', 'name email phone avatar');
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async updateStatus(id: string, status: string, userId: string, userRole: string) {
    const booking = await this.bookingModel.findById(id);
    if (!booking) throw new NotFoundException('Booking not found');

    if (userRole === 'HOST' && booking.hostId.toString() !== userId) {
      throw new BadRequestException('Not authorized to update this booking');
    }

    booking.status = status;
    if (status === 'completed') {
      await this.vehicleModel.findByIdAndUpdate(booking.vehicleId, { $inc: { totalBookings: 1 } });
    }
    return booking.save();
  }

  async confirmPayment(id: string, razorpayOrderId: string, razorpayPaymentId: string) {
    const booking = await this.bookingModel.findByIdAndUpdate(
      id,
      {
        razorpayOrderId,
        razorpayPaymentId,
        paymentStatus: 'completed',
        status: 'confirmed',
      },
      { new: true },
    );
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async cancel(id: string, customerId: string) {
    const booking = await this.bookingModel.findById(id);
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.customerId.toString() !== customerId) {
      throw new BadRequestException('Not authorized to cancel this booking');
    }
    booking.status = 'cancelled';
    if (booking.paymentStatus === 'completed') {
      booking.paymentStatus = 'refunded';
    }
    return booking.save();
  }

  async findAll(query: any = {}) {
    const { status, page = 1, limit = 20 } = query;
    const filter: any = {};
    if (status) filter.status = status;
    const total = await this.bookingModel.countDocuments(filter);
    const bookings = await this.bookingModel
      .find(filter)
      .populate('vehicleId')
      .populate('customerId', 'name email phone')
      .populate('hostId', 'name email phone')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    return { bookings, total, page: Number(page), limit: Number(limit) };
  }
}
