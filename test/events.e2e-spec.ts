import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { DataSource } from 'typeorm';

describe('Events (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    dataSource = moduleFixture.get(DataSource);
  });

  afterAll(async () => {
    await dataSource.destroy();
    await app.close();
  });

  it('POST /events should create event', async () => {
    const response = await request(app.getHttpServer())
      .post('/events')
      .send({
        title: 'E2E test',
        description: 'description',
        endDate: '2026-12-31',
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe('E2E test');
    expect(response.body.description).toBe('description');
    expect(response.body.endDate).toBe('2026-12-31');
  });

  it('POST /events fail', async () => {
    await request(app.getHttpServer())
      .post('/events')
      .send({
        description: 'No title',
        endDate: '2026-12-31',
      })
      .expect(400);
  });
});
