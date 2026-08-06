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
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';
import { ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { DogEntity } from './entities/dog.entity';

@Controller('dogs')
export class DogController {
  constructor(private dogService: DogService) {}

  @Post()
  @ApiCreatedResponse({ type: DogEntity })
  create(
    @Body()
    data: CreateDogDto,
  ) {
    return this.dogService.create(data);
  }

  @Get()
  @ApiOkResponse({ type: [DogEntity] })
  findAll() {
    return this.dogService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: DogEntity })
  findOne(@Param('id') id: string) {
    return this.dogService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: DogEntity })
  update(
    @Param('id') id: string,
    @Body()
    data: UpdateDogDto,
  ) {
    return this.dogService.update(id, data);
  }

  @Delete(':id')
  @ApiOkResponse({ type: DogEntity })
  remove(@Param('id') id: string) {
    return this.dogService.remove(id);
  }
}
