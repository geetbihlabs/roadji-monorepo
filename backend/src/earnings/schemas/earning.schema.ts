import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EarningDocument = Earning & Document;

@Schema({ timestamps: true })
export class Earning {
  @Prop({ required: true, ref: 'User' })
  hostId: string;

  @Prop({ required: true, ref: 'Booking' })
  bookingId: string;

  @Prop({ required: true })
  grossAmount: number;

  @Prop({ required: true })
  platformFee: number;

  @Prop({ default: 0 })
  taxAmount: number;

  @Prop({ required: true })
  netAmount: number;

  @Prop({ default: 'pending', enum: ['pending', 'credited', 'withdrawn'] })
  status: string;
}

export const EarningSchema = SchemaFactory.createForClass(Earning);
EarningSchema.index({ hostId: 1 });
EarningSchema.index({ status: 1 });
EarningSchema.index({ createdAt: -1 });
