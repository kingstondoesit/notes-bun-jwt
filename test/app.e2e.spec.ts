import { describe, test } from 'bun:test';
import { Test, request } from 'bunavel/testing';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  test('GET /', async () => {
    await using app = await Test.createTestingModule(AppModule).compile();
    await request(app).get('/').expect(200, 'Hello World!');
  });
});
