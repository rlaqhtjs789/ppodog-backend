import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DogModule } from './dog/dog.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [DogModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
