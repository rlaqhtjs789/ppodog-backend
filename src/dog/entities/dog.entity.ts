import { ApiProperty } from '@nestjs/swagger';
import { DogGender } from 'generated/prisma/enums';

export class DogEntity {
  id: string;
  name: string;
  breed: string;
  birthday: Date;
  @ApiProperty({ enum: DogGender })
  gender: DogGender;
  neutered: boolean;
  weightKg: number;
  createdAt: Date;
}
