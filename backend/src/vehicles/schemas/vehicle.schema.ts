import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VehicleDocument = Vehicle & Document;

@Schema({ timestamps: true })
export class Vehicle {
  @Prop({ required: true })
  hostId: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, enum: ['car', 'bike', 'scooter', 'auto'] })
  category: string;

  @Prop({ required: true })
  brand: string;

  @Prop({ required: true })
  model: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true, unique: true })
  registrationNumber: string;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ required: true, min: 0 })
  pricePerDay: number;

  @Prop()
  pricePerHour?: number;

  @Prop({ type: Object, required: true })
  location: {
    city: string;
    area: string;
    address: string;
    coordinates?: { lat: number; lng: number };
  };

  @Prop({ type: [String], default: [] })
  features: string[];

  @Prop()
  description?: string;

  @Prop({ default: 'active', enum: ['active', 'inactive', 'maintenance'] })
  status: string;

  @Prop({ default: 0, min: 0, max: 5 })
  rating: number;

  @Prop({ default: 0 })
  totalBookings: number;
}

export const VehicleSchema = SchemaFactory.createForClass(Vehicle);
VehicleSchema.index({ category: 1, status: 1 });
VehicleSchema.index({ hostId: 1 });
VehicleSchema.index({ 'location.city': 1 });
VehicleSchema.index({ pricePerDay: 1 });
VehicleSchema.index({ registrationNumber: 1 }, { unique: true });
