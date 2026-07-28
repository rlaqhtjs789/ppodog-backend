import { Injectable, NotFoundException } from '@nestjs/common';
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
  async findOne(id: string) {
    const dog = await this.prisma.dog.findUnique({ where: { id } });
    if (!dog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }
    return dog;
  }

  async update(id: string, data: UpdateDogDto) {
    await this.findOne(id); // Check if the dog exists before updating
    return this.prisma.dog.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if the dog exists before deleting
    return this.prisma.dog.delete({ where: { id } });
  }
}
