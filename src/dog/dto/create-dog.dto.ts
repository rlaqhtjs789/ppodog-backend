import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class CreateDogDto {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsNotEmpty()
  breed: string;
  @IsNumber()
  weightKg: number;
  @Type(() => Date)
  @IsDate()
  birthday: Date;
  @IsEnum(['MALE', 'FEMALE'])
  gender: 'MALE' | 'FEMALE';
  @IsBoolean()
  neutered: boolean;
}
