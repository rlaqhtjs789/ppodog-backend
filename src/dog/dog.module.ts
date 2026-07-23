import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { DogController } from './dog.controller';
import { DogService } from './dog.service';

@Module({
  imports: [PrismaModule],
  controllers: [DogController],
  providers: [DogService],
})
export class DogModule {}
