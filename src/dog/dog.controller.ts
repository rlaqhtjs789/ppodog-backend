import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { DogService } from './dog.service';
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { DogEntity } from './entities/dog.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import type { AuthenticatedRequest } from 'src/auth/interfaces/authenticated-request.interface';

@Controller('dogs')
@ApiBearerAuth()
@UseGuards(AuthGuard)
export class DogController {
  constructor(private dogService: DogService) {}

  @Post()
  @ApiCreatedResponse({ type: DogEntity })
  create(@Req() req: AuthenticatedRequest, @Body() data: CreateDogDto) {
    return this.dogService.create(req.user.sub, data);
  }

  @Get()
  @ApiOkResponse({ type: [DogEntity] })
  findAll(@Req() req: AuthenticatedRequest) {
    return this.dogService.findAll(req.user.sub);
  }

  @Get(':id')
  @ApiOkResponse({ type: DogEntity })
  findOne(@Req() req: AuthenticatedRequest, @Param('id') id: string) {
    return this.dogService.findOne(req.user.sub, id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: DogEntity })
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body()
    data: UpdateDogDto,
  ) {
    return this.dogService.update(req.user.sub, id, data);
  }

  @Delete(':id')
  @ApiOkResponse({ type: DogEntity })
  remove(@Req() req: AuthenticatedRequest, @Param('id') id: string) {
    return this.dogService.remove(req.user.sub, id);
  }
}
