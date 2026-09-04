import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { DogController } from './dog.controller';
import { DogService } from './dog.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [DogController],
  providers: [DogService],
})
export class DogModule {}
