import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDogDto } from './dto/create-dog.dto';
import { UpdateDogDto } from './dto/update-dog.dto';

@Injectable()
export class DogService {
  constructor(private prisma: PrismaService) {}

  create(userId: string, data: CreateDogDto) {
    return this.prisma.dog.create({
      data: {
        ...data,
        owner: {
          connect: { id: userId },
        },
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.dog.findMany({
      where: {
        ownerId: userId,
      },
    });
  }
  async findOne(userId: string, id: string) {
    const dog = await this.prisma.dog.findFirst({
      where: { id, ownerId: userId },
    });
    if (!dog) {
      throw new NotFoundException(`Dog with ID ${id} not found`);
    }
    return dog;
  }

  async update(userId: string, id: string, data: UpdateDogDto) {
    await this.findOne(userId, id); // Check if the dog exists before updating
    return this.prisma.dog.update({ where: { id }, data });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id); // Check if the dog exists before deleting
    return this.prisma.dog.delete({ where: { id } });
  }
}
