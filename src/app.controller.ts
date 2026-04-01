import { Controller, Get, Query, Post, Logger } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { SessionManagerService } from './session-manager.service';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(
    private readonly scraper: ScraperService,
    private readonly sessionManager: SessionManagerService,
  ) {}

  /**
   * Start scraping — pass multiple queries comma-separated
   * GET /scrape?query=CTO digital agency,Founder SaaS,CEO startup&location=USA
   */
  @Get('scrape')
  async scrape(
    @Query('query') query: string = 'CTO digital agency',
    @Query('location') location: string = 'United States',
  ) {
    // Split comma-separated queries
    const queries = query.split(',').map(q => q.trim()).filter(q => q.length > 0);
    this.logger.log(`[API] GET /scrape called → ${JSON.stringify({ queries, location })}`);

    // Run in background so the HTTP response returns immediately
    this.scraper.scrapeSearch(queries, location).catch((err) => {
      this.logger.error(`[API] Scrape background error → ${JSON.stringify({ error: err.message, stack: err.stack?.split('\n')[0] })}`);
    });

    const response = {
      status: 'started',
      message: `Scraping ${queries.length} queries in ${location}. Cycles through them forever until /stop.`,
      queries,
    };
    this.logger.log(`[API] /scrape response → ${JSON.stringify(response)}`);
    return response;
  }

  /**
   * Start ICP-based scraping
   * GET /scrape-icp?icp=saas|legal|ecommerce|startup|all
   */
  @Get('scrape-icp')
  async scrapeIcp(
    @Query('icp') icp: string = 'saas',
  ) {
    this.logger.log(`[API] GET /scrape-icp called → ${JSON.stringify({ icp })}`);

    if (icp === 'all') {
      // Run all ICPs sequentially in background
      (async () => {
        for (const key of ['saas', 'legal', 'ecommerce', 'startup']) {
          await this.scraper.scrapeIcp(key);
        }
      })().catch((err) => {
        this.logger.error(`[API] ICP scrape error → ${JSON.stringify({ error: err.message })}`);
      });
    } else {
      this.scraper.scrapeIcp(icp).catch((err) => {
        this.logger.error(`[API] ICP scrape error → ${JSON.stringify({ error: err.message })}`);
      });
    }

    const response = {
      status: 'started',
      message: `ICP scrape "${icp}" started. Check terminal logs for progress.`,
      availableIcps: ['saas', 'legal', 'ecommerce', 'startup', 'all'],
    };
    this.logger.log(`[API] /scrape-icp response → ${JSON.stringify(response)}`);
    return response;
  }

  /** GET /leads — view all scraped leads */
  @Get('leads')
  async getLeads() {
    this.logger.log('[API] GET /leads called');
    const leads = await this.scraper.getAllLeads();
    this.logger.log(`[API] /leads response → ${JSON.stringify({ count: leads.length })}`);
    return leads;
  }

  /** GET /stats — quick stats */
  @Get('stats')
  async getStats() {
    this.logger.log('[API] GET /stats called');
    const dbStats = await this.scraper.getStats();
    const sessionStats = this.sessionManager.getStats();
    const response = { ...dbStats, session: sessionStats };
    this.logger.log(`[API] /stats response → ${JSON.stringify(response)}`);
    return response;
  }

  /** GET /status — live scraping status for frontend dashboard */
  @Get('status')
  getStatus() {
    return this.scraper.getStatus();
  }

  /** POST /stop — close browser */
  @Post('stop')
  async stop() {
    this.logger.log('[API] POST /stop called');
    await this.scraper.closeBrowser();
    const response = { status: 'Browser closed' };
    this.logger.log(`[API] /stop response → ${JSON.stringify(response)}`);
    return response;
  }
}
