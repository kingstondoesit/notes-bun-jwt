import { describe, test } from 'bun:test';
import { Test, request } from 'bunavel/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  test('returns what AppService says', async () => {
    await using app = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    })
      .overrideProvider(AppService)
      .useValue({ getHello: () => 'Hello from a fake' })
      .compile();
    await request(app).get('/').expect(200, 'Hello from a fake');
  });
});
