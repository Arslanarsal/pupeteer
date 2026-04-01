import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Allow frontend to call API
  await app.listen(3000);
  console.log(`
  ╔══════════════════════════════════════════════════╗
  ║  Qodeon Leads Scraper Running on port 3000       ║
  ╠══════════════════════════════════════════════════╣
  ║                                                  ║
  ║  Backend API:  http://localhost:3000              ║
  ║  Frontend:     http://localhost:3001              ║
  ║                                                  ║
  ║  Start scraping:                                 ║
  ║  http://localhost:3000/scrape?query=CTO+agency   ║
  ║                                                  ║
  ╚══════════════════════════════════════════════════╝
  `);
}
bootstrap();
