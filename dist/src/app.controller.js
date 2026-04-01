"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AppController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const scraper_service_1 = require("./scraper.service");
const session_manager_service_1 = require("./session-manager.service");
let AppController = AppController_1 = class AppController {
    scraper;
    sessionManager;
    logger = new common_1.Logger(AppController_1.name);
    constructor(scraper, sessionManager) {
        this.scraper = scraper;
        this.sessionManager = sessionManager;
    }
    async scrape(query = 'CTO digital agency', location = 'United States') {
        const queries = query.split(',').map(q => q.trim()).filter(q => q.length > 0);
        this.logger.log(`[API] GET /scrape called → ${JSON.stringify({ queries, location })}`);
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
    async scrapeIcp(icp = 'saas') {
        this.logger.log(`[API] GET /scrape-icp called → ${JSON.stringify({ icp })}`);
        if (icp === 'all') {
            (async () => {
                for (const key of ['saas', 'legal', 'ecommerce', 'startup']) {
                    await this.scraper.scrapeIcp(key);
                }
            })().catch((err) => {
                this.logger.error(`[API] ICP scrape error → ${JSON.stringify({ error: err.message })}`);
            });
        }
        else {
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
    async getLeads() {
        this.logger.log('[API] GET /leads called');
        const leads = await this.scraper.getAllLeads();
        this.logger.log(`[API] /leads response → ${JSON.stringify({ count: leads.length })}`);
        return leads;
    }
    async getStats() {
        this.logger.log('[API] GET /stats called');
        const dbStats = await this.scraper.getStats();
        const sessionStats = this.sessionManager.getStats();
        const response = { ...dbStats, session: sessionStats };
        this.logger.log(`[API] /stats response → ${JSON.stringify(response)}`);
        return response;
    }
    getStatus() {
        return this.scraper.getStatus();
    }
    async stop() {
        this.logger.log('[API] POST /stop called');
        await this.scraper.closeBrowser();
        const response = { status: 'Browser closed' };
        this.logger.log(`[API] /stop response → ${JSON.stringify(response)}`);
        return response;
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)('scrape'),
    __param(0, (0, common_1.Query)('query')),
    __param(1, (0, common_1.Query)('location')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "scrape", null);
__decorate([
    (0, common_1.Get)('scrape-icp'),
    __param(0, (0, common_1.Query)('icp')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AppController.prototype, "scrapeIcp", null);
__decorate([
    (0, common_1.Get)('leads'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getLeads", null);
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "getStatus", null);
__decorate([
    (0, common_1.Post)('stop'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppController.prototype, "stop", null);
exports.AppController = AppController = AppController_1 = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [scraper_service_1.ScraperService,
        session_manager_service_1.SessionManagerService])
], AppController);
//# sourceMappingURL=app.controller.js.map