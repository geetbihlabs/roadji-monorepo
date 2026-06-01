import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Earning } from './schemas/earning.schema';
import { Booking } from '../bookings/schemas/booking.schema';

@Injectable()
export class EarningsService {
  constructor(
    @InjectModel(Earning.name) private earningModel: Model<Earning>,
    @InjectModel(Booking.name) private bookingModel: Model<Booking>,
  ) {}

  async findByHost(hostId: string, query: any = {}) {
    const { page = 1, limit = 20 } = query;
    const filter = { hostId };
    const total = await this.earningModel.countDocuments(filter);
    const earnings = await this.earningModel
      .find(filter)
      .populate('bookingId')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });
    return { earnings, total, page: Number(page), limit: Number(limit) };
  }

  async getSummary(hostId: string) {
    const total = await this.earningModel.aggregate([
      { $match: { hostId } },
      { $group: { _id: null, totalGross: { $sum: '$grossAmount' }, totalNet: { $sum: '$netAmount' }, totalFees: { $sum: '$platformFee' } } },
    ]);

    const byStatus = await this.earningModel.aggregate([
      { $match: { hostId } },
      { $group: { _id: '$status', count: { $sum: 1 }, amount: { $sum: '$netAmount' } } },
    ]);

    const monthly = await this.earningModel.aggregate([
      { $match: { hostId } },
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, earnings: { $sum: '$netAmount' } } },
      { $sort: { _id: 1 } },
      { $limit: 12 },
    ]);

    return {
      totalGross: total[0]?.totalGross || 0,
      totalNet: total[0]?.totalNet || 0,
      totalFees: total[0]?.totalFees || 0,
      byStatus,
      monthly,
    };
  }

  async create(booking: any) {
    const earning = new this.earningModel({
      hostId: booking.hostId,
      bookingId: booking._id,
      grossAmount: booking.basePrice,
      platformFee: booking.platformFee,
      netAmount: booking.basePrice - booking.platformFee,
      status: 'pending',
    });
    return earning.save();
  }

  async credit(earningId: string) {
    return this.earningModel.findByIdAndUpdate(earningId, { status: 'credited' }, { new: true });
  }

  async getAdminSummary() {
    const total = await this.earningModel.aggregate([
      { $group: { _id: null, totalGross: { $sum: '$grossAmount' }, totalFees: { $sum: '$platformFee' }, count: { $sum: 1 } } },
    ]);
    return total[0] || { totalGross: 0, totalFees: 0, count: 0 };
  }
}
