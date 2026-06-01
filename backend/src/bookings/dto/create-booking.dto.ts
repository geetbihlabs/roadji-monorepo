import { IsString, IsNumber, Min } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  vehicleId: string;

  @IsString()
  startDate: string;

  @IsString()
  endDate: string;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsString()
  pickupLocation: string;

  @IsString()
  endLocation?: string;
}
