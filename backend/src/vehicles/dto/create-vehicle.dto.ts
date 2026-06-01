import { IsString, IsNumber, IsEnum, IsArray, IsOptional, ValidateNested, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

class LocationDto {
  @IsString() city: string;
  @IsString() area: string;
  @IsString() address: string;
  @IsOptional() coordinates?: { lat: number; lng: number };
}

export class CreateVehicleDto {
  @IsString()
  title: string;

  @IsEnum(['car', 'bike', 'scooter', 'auto'])
  category: string;

  @IsString()
  brand: string;

  @IsString()
  model: string;

  @IsNumber()
  year: number;

  @IsString()
  registrationNumber: string;

  @IsNumber()
  @Min(0)
  pricePerDay: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  pricePerHour?: number;

  @ValidateNested()
  @Type(() => LocationDto)
  location: LocationDto;

  @IsArray()
  @IsString({ each: true })
  features: string[];

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}