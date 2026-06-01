import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vehicle } from './schemas/vehicle.schema';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(@InjectModel(Vehicle.name) private vehicleModel: Model<Vehicle>) {}

  async findAll(query: any = {}) {
    const { category, city, minPrice, maxPrice, status = 'active', search, page = 1, limit = 20 } = query;
    const filter: any = {};

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (city) filter['location.city'] = { $regex: city, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { 'location.area': { $regex: search, $options: 'i' } },
      ];
    }

    const total = await this.vehicleModel.countDocuments(filter);
    const vehicles = await this.vehicleModel
      .find(filter)
      .populate('hostId', 'name email phone avatar')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    return { vehicles, total, page: Number(page), limit: Number(limit) };
  }

  async findById(id: string) {
    const vehicle = await this.vehicleModel
      .findById(id)
      .populate('hostId', 'name email phone avatar');
    if (!vehicle) throw new NotFoundException('Vehicle not found');
    return vehicle;
  }

  async findByHost(hostId: string) {
    return this.vehicleModel.find({ hostId }).sort({ createdAt: -1 });
  }

  async create(createDto: CreateVehicleDto, hostId: string) {
    const vehicle = new this.vehicleModel({ ...createDto, hostId });
    return vehicle.save();
  }

  async update(id: string, updateDto: UpdateVehicleDto, hostId: string) {
    const vehicle = await this.vehicleModel.findById(id);
    if (!vehicle) throw new NotFoundException('Vehicle not found');
    if (vehicle.hostId.toString() !== hostId) throw new ForbiddenException('You can only update your own vehicles');
    Object.assign(vehicle, updateDto);
    return vehicle.save();
  }

  async delete(id: string, hostId: string) {
    const vehicle = await this.vehicleModel.findById(id);
    if (!vehicle) throw new NotFoundException('Vehicle not found');
    if (vehicle.hostId.toString() !== hostId) throw new ForbiddenException('You can only delete your own vehicles');
    return this.vehicleModel.findByIdAndDelete(id);
  }

  async getFeatured(limit = 8) {
    return this.vehicleModel
      .find({ status: 'active' })
      .sort({ totalBookings: -1, rating: -1 })
      .limit(limit);
  }
}
