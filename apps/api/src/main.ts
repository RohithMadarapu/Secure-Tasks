import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import helmet from 'helmet';
import * as cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.use(helmet());
  app.use(cors());
  await app.listen(3333);
  // eslint-disable-next-line no-console
  console.log('API listening on http://localhost:3333');
}
bootstrap();
