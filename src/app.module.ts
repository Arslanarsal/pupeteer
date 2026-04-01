import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ScraperService } from './scraper.service';
import { PrismaService } from './prisma.service';
import { EmailVerifyService } from './email-verify.service';
import { HumanBehaviorService } from './human-behavior.service';
import { SessionManagerService } from './session-manager.service';

@Module({
  controllers: [AppController],
  providers: [
    ScraperService,
    PrismaService,
    EmailVerifyService,
    HumanBehaviorService,
    SessionManagerService,
  ],
})
export class AppModule {}
