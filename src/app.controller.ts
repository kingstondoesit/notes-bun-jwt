import { Controller, Get, inject } from 'bunavel';
import { AppService } from './app.service';

@Controller()
export class AppController {
  private readonly appService = inject(AppService);

  @Get('/')
  getHello() {
    return this.appService.getHello();
  }
}
