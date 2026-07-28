import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';

@Injectable()
export class DogService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateDogDto) {
    return this.prisma.dog.create({ data });
  }

  findAll() {
    return this.prisma.dog.findMany();
  }
  findOne(id: string) {
    return this.prisma.dog.findUnique({ where: { id } });
  }

  update(id: string, data: UpdateDogDto) {
    return this.prisma.dog.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.dog.delete({ where: { id } });
  }
}
