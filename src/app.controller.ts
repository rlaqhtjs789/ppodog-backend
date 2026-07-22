import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): { status: string } {
    return { status: 'ok' };
  }

  @Get('greet/:name')
  getGreet(@Param('name') name: string): { message: string } {
    return { message: `안녕, ${name}!` };
  }

  @Post('echo')
  echo(@Body() body: any): any {
    return body;
  }
}
