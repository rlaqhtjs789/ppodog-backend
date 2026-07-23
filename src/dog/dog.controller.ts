import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Param,
} from '@nestjs/common';
import { DogService } from './dog.service';

@Controller('dog')
export class DogController {
  constructor(private dogService: DogService) {}

  @Post()
  create(
    @Body()
    data: {
      name: string;
      breed: string;
      birthday: Date;
      gender: 'MALE' | 'FEMALE';
      neutered: boolean;
      weightKg: number;
    },
  ) {
    return this.dogService.create(data);
  }

  @Get()
  findAll() {
    return this.dogService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dogService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    data: {
      name?: string;
      breed?: string;
      birthday?: Date;
      gender?: 'MALE' | 'FEMALE';
      neutered?: boolean;
      weightKg?: number;
    },
  ) {
    return this.dogService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dogService.remove(id);
  }
}
