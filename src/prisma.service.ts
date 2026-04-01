import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  public client: PrismaClient;

  constructor() {
    const connectionString = process.env.DATABASE_URL!;
    this.logger.log(`[DB] Initializing Prisma → ${JSON.stringify({
      database: connectionString.replace(/:[^:@]+@/, ':***@'),
    })}`);
    const adapter = new PrismaPg({ connectionString });
    this.client = new PrismaClient({ adapter });
  }

  async onModuleInit() {
    this.logger.log('[DB] Connecting to PostgreSQL...');
    await this.client.$connect();
    this.logger.log('[DB] Connected to PostgreSQL successfully');
  }

  async onModuleDestroy() {
    this.logger.log('[DB] Disconnecting from PostgreSQL...');
    await this.client.$disconnect();
    this.logger.log('[DB] Disconnected from PostgreSQL');
  }
}
