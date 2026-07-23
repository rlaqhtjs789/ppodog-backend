import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DogService {
  constructor(private prisma: PrismaService) {}

  create(data: {
    name: string;
    breed: string;
    birthday: Date;
    gender: 'MALE' | 'FEMALE';
    neutered: boolean;
    weightKg: number;
  }) {
    return this.prisma.dog.create({ data });
  }

  findAll() {
    return this.prisma.dog.findMany();
  }
  findOne(id: string) {
    return this.prisma.dog.findUnique({ where: { id } });
  }

  update(
    id: string,
    data: {
      name?: string;
      breed?: string;
      birthday?: Date;
      gender?: 'MALE' | 'FEMALE';
      neutered?: boolean;
      weightKg?: number;
    },
  ) {
    return this.prisma.dog.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.dog.delete({ where: { id } });
  }
}
