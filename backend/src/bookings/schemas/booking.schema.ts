import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ required: true, ref: 'Vehicle' })
  vehicleId: string;

  @Prop({ required: true, ref: 'User' })
  customerId: string;

  @Prop({ required: true, ref: 'User' })
  hostId: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true })
  startTime: string;

  @Prop({ required: true })
  endTime: string;

  @Prop({ required: true })
  pickupLocation: string;

  @Prop()
  dropLocation?: string;

  @Prop({ required: true })
  totalDays: number;

  @Prop({ required: true })
  basePrice: number;

  @Prop({ required: true })
  platformFee: number;

  @Prop({ required: true })
  totalPrice: number;

  @Prop({ default: 'pending', enum: ['pending', 'confirmed', 'ongoing', 'completed', 'cancelled'] })
  status: string;

  @Prop({ default: 'pending', enum: ['pending', 'completed', 'failed', 'refunded'] })
  paymentStatus: string;

  @Prop()
  razorpayOrderId?: string;

  @Prop()
  razorpayPaymentId?: string;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);
BookingSchema.index({ vehicleId: 1 });
BookingSchema.index({ customerId: 1 });
BookingSchema.index({ hostId: 1 });
BookingSchema.index({ status: 1 });
BookingSchema.index({ createdAt: -1 });
