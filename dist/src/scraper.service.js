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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var ScraperService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScraperService = void 0;
const common_1 = require("@nestjs/common");
const playwright_extra_1 = require("playwright-extra");
const puppeteer_extra_plugin_stealth_1 = __importDefault(require("puppeteer-extra-plugin-stealth"));
const prisma_service_1 = require("./prisma.service");
const email_verify_service_1 = require("./email-verify.service");
const human_behavior_service_1 = require("./human-behavior.service");
const session_manager_service_1 = require("./session-manager.service");
playwright_extra_1.chromium.use((0, puppeteer_extra_plugin_stealth_1.default)());
const JUNK_NAMES = [
    'Security Verification',
    'Unknown',
    'Sign In',
    'Page not found',
];
const BLOCK_URL_PATTERNS = [
    '/checkpoint/',
    '/authwall',
    '/challenge/',
    '/feed/update',
];
const BLOCK_TEXT_PHRASES = [
    'unusual activity',
    'verify your identity',
    'restricted',
    'suspicious activity',
    'security check',
    'confirm your identity',
    'we need you to verify',
    'account has been restricted',
];
const ICP_CONFIGS = {
    saas: {
        name: 'Mid-Market SaaS Companies',
        queries: [
            'CTO SaaS company',
            'VP of Engineering software company',
            'Head of Engineering SaaS',
            'Director of Engineering software',
            'VP of Product SaaS',
            'Chief Product Officer software',
        ],
        locations: ['United States', 'United Kingdom', 'Germany', 'Netherlands'],
    },
    legal: {
        name: 'Legal & Healthcare Firms',
        queries: [
            'Managing Partner law firm',
            'COO healthcare',
            'Director of Operations legal',
            'Chief Innovation Officer healthcare',
            'IT Director law firm',
            'Director of Legal Operations',
        ],
        locations: ['United States', 'United Kingdom', 'UAE'],
    },
    ecommerce: {
        name: 'E-Commerce & DTC Brands',
        queries: [
            'CTO e-commerce',
            'VP of Technology retail',
            'Head of Data e-commerce',
            'Director of E-Commerce',
            'Chief Digital Officer retail',
        ],
        locations: ['United States', 'United Kingdom', 'UAE'],
    },
    startup: {
        name: 'Funded Startups Building AI',
        queries: [
            'CEO AI startup',
            'Founder machine learning SaaS',
            'CTO AI fintech',
            'Co-Founder legal tech startup',
            'Technical Co-Founder AI',
            'Founder health tech startup',
        ],
        locations: ['United States', 'United Kingdom', 'Germany', 'Netherlands'],
    },
};
const INDUSTRY_KEYWORDS = {
    'SaaS / Software': ['saas', 'software', 'platform', 'cloud', 'api', 'devtools', 'developer tools'],
    'Legal': ['law', 'legal', 'attorney', 'lawyer', 'counsel', 'litigation', 'law firm', 'paralegal'],
    'Healthcare': ['health', 'medical', 'hospital', 'clinical', 'pharma', 'biotech', 'healthcare', 'patient', 'hipaa'],
    'E-Commerce / Retail': ['ecommerce', 'e-commerce', 'retail', 'dtc', 'shopify', 'marketplace', 'consumer goods'],
    'FinTech': ['fintech', 'financial', 'banking', 'payments', 'insurance', 'lending', 'credit'],
    'AI / Machine Learning': ['artificial intelligence', 'machine learning', 'deep learning', 'llm', 'nlp', 'computer vision'],
    'Marketing / Agency': ['marketing', 'agency', 'advertising', 'creative agency', 'digital agency', 'media agency', 'branding'],
    'Consulting': ['consulting', 'advisory', 'consultant', 'management consulting', 'strategy consulting'],
    'Education': ['education', 'edtech', 'university', 'learning', 'school', 'academic', 'training'],
    'Real Estate': ['real estate', 'property', 'realty', 'proptech', 'mortgage'],
    'Recruiting / HR': ['recruiting', 'staffing', 'talent', 'hr tech', 'human resources', 'hiring'],
};
let ScraperService = ScraperService_1 = class ScraperService {
    prisma;
    emailVerify;
    humanBehavior;
    sessionManager;
    logger = new common_1.Logger(ScraperService_1.name);
    context = null;
    page = null;
    stopRequested = false;
    scrapeStatus = {
        isRunning: false,
        currentProfile: null,
        currentProfileIndex: 0,
        totalProfilesOnPage: 0,
        currentQuery: null,
        currentLocation: null,
        currentPage: 0,
        lastAction: 'Idle',
        nextDelayMs: 0,
        nextDelayEnd: null,
        logs: [],
    };
    constructor(prisma, emailVerify, humanBehavior, sessionManager) {
        this.prisma = prisma;
        this.emailVerify = emailVerify;
        this.humanBehavior = humanBehavior;
        this.sessionManager = sessionManager;
    }
    getStatus() {
        return { ...this.scrapeStatus };
    }
    pushLog(msg) {
        this.scrapeStatus.logs.unshift(msg);
        if (this.scrapeStatus.logs.length > 50)
            this.scrapeStatus.logs.length = 50;
    }
    normalizeUrl(url) {
        return url.split('?')[0].split('#')[0].replace(/\/+$/, '');
    }
    async launchBrowser() {
        const profilePath = process.env.CHROME_PROFILE_PATH || '/home/arslan/.config/chrome-scraper';
        const profileDir = process.env.CHROME_PROFILE_DIR || 'Profile 10';
        this.logger.log(`[BROWSER] Launching Chrome → ${JSON.stringify({
            profilePath,
            profileDir,
            headless: false,
            channel: 'chrome',
            stealth: true,
            args: ['--no-first-run', '--no-sandbox', '--start-maximized'],
        })}`);
        this.context = await playwright_extra_1.chromium.launchPersistentContext(profilePath, {
            headless: false,
            channel: 'chrome',
            args: [
                `--profile-directory=${profileDir}`,
                '--no-first-run',
                '--no-sandbox',
                '--start-maximized',
                '--disable-infobars',
                '--excludeSwitches=enable-automation',
            ],
            ignoreDefaultArgs: ['--enable-automation'],
            viewport: null,
        });
        this.page = this.context.pages()[0] || (await this.context.newPage());
        this.logger.log(`[BROWSER] Chrome launched successfully → ${JSON.stringify({
            pagesOpen: this.context.pages().length,
            url: this.page.url(),
        })}`);
    }
    async closeBrowser() {
        this.logger.log('[BROWSER] Closing browser...');
        this.stopRequested = true;
        if (this.context) {
            await this.context.close();
            this.context = null;
            this.page = null;
            this.logger.log('[BROWSER] Browser closed successfully');
        }
        else {
            this.logger.log('[BROWSER] No browser to close');
        }
    }
    async detectBlock() {
        try {
            const url = this.page.url();
            const title = await this.page.title();
            for (const pattern of BLOCK_URL_PATTERNS) {
                if (url.includes(pattern) && !url.includes('/feed/')) {
                    this.logger.warn(`[BLOCK] Detected via URL → ${JSON.stringify({ pattern, url })}`);
                    return true;
                }
            }
            const blockTitles = [
                'Security Verification',
                'Suspicious',
                'Verification required',
                'Challenge',
                'Restricted',
                'Sign In',
                'Page not found',
            ];
            for (const blockTitle of blockTitles) {
                if (title.includes(blockTitle)) {
                    this.logger.warn(`[BLOCK] Detected via title → ${JSON.stringify({ matchedTitle: blockTitle, pageTitle: title })}`);
                    return true;
                }
            }
            if (title.trim() === 'LinkedIn') {
                this.logger.warn(`[BLOCK] Detected via title (exact match) → ${JSON.stringify({ pageTitle: title })}`);
                return true;
            }
            const bodyText = await this.page.evaluate(() => document.body.innerText.substring(0, 2000).toLowerCase());
            for (const phrase of BLOCK_TEXT_PHRASES) {
                if (bodyText.includes(phrase)) {
                    this.logger.warn(`[BLOCK] Detected via body text → ${JSON.stringify({ phrase, url })}`);
                    return true;
                }
            }
            return false;
        }
        catch (error) {
            this.logger.warn(`[BLOCK] Detection check failed → ${JSON.stringify({ error: error.message })}`);
            return false;
        }
    }
    async handleBlock() {
        this.logger.warn('[BLOCK] ==============================');
        this.logger.warn('[BLOCK] BLOCK/CAPTCHA DETECTED!');
        this.logger.warn('[BLOCK] Please solve the CAPTCHA in the browser window.');
        this.logger.warn('[BLOCK] Polling every 10s for up to 5 minutes...');
        this.logger.warn('[BLOCK] ==============================');
        for (let i = 0; i < 30; i++) {
            await this.page.waitForTimeout(10_000);
            const stillBlocked = await this.detectBlock();
            this.logger.log(`[BLOCK] Poll ${i + 1}/30 → ${JSON.stringify({ stillBlocked, elapsedSeconds: (i + 1) * 10 })}`);
            if (!stillBlocked) {
                this.logger.log('[BLOCK] Block resolved! Resuming scraping...');
                return true;
            }
        }
        this.logger.error('[BLOCK] Still blocked after 5 minutes of waiting');
        this.sessionManager.recordError();
        const check = this.sessionManager.canViewProfile();
        if (!check.allowed) {
            this.logger.error(`[BLOCK] Cannot continue → ${JSON.stringify({ reason: check.reason })}`);
            return false;
        }
        const backoffDelay = this.sessionManager.getBackoffDelay();
        this.logger.warn(`[BLOCK] Applying exponential backoff → ${JSON.stringify({
            backoffMs: backoffDelay,
            backoffMinutes: (backoffDelay / 60000).toFixed(1),
        })}`);
        await this.page.waitForTimeout(backoffDelay);
        return true;
    }
    clearTimer() {
        this.scrapeStatus.nextDelayEnd = null;
        this.scrapeStatus.nextDelayMs = 0;
    }
    async waitRemainingTimer(profileStartTime, delay) {
        const elapsed = Date.now() - profileStartTime;
        const remaining = delay - elapsed;
        if (remaining > 0) {
            this.scrapeStatus.lastAction = `Done with profile — waiting ${(remaining / 60000).toFixed(1)} min remaining`;
            this.logger.log(`[TIMER] Work done, waiting remaining → ${JSON.stringify({
                elapsedMs: elapsed,
                remainingMs: remaining,
                remainingMinutes: (remaining / 60000).toFixed(1),
            })}`);
            await this.page.waitForTimeout(remaining);
        }
        else {
            this.logger.log(`[TIMER] Work took longer than timer → ${JSON.stringify({
                elapsedMs: elapsed,
                delayMs: delay,
                overageMs: elapsed - delay,
            })}`);
        }
        this.scrapeStatus.nextDelayEnd = null;
        this.scrapeStatus.nextDelayMs = 0;
    }
    async checkLogin() {
        this.logger.log('[LOGIN] Checking LinkedIn login status...');
        await this.page.goto('https://www.linkedin.com/feed/', {
            waitUntil: 'domcontentloaded',
            timeout: 30000,
        });
        await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
        const url = this.page.url();
        this.logger.log(`[LOGIN] Current URL → ${JSON.stringify({ url })}`);
        if (url.includes('/login') || url.includes('/authwall')) {
            this.logger.warn('[LOGIN] ==============================');
            this.logger.warn('[LOGIN] NOT LOGGED IN!');
            this.logger.warn('[LOGIN] Please log in manually in the browser window.');
            this.logger.warn('[LOGIN] You have 2 MINUTES to log in...');
            this.logger.warn('[LOGIN] ==============================');
            await this.page.waitForTimeout(120000);
            const newUrl = this.page.url();
            this.logger.log(`[LOGIN] After wait URL → ${JSON.stringify({ url: newUrl })}`);
            if (newUrl.includes('/login') || newUrl.includes('/authwall')) {
                this.logger.error('[LOGIN] Still not logged in after 2 minutes. ABORTING.');
                return false;
            }
        }
        this.logger.log('[LOGIN] LinkedIn login confirmed!');
        return true;
    }
    classifyIndustry(title, company, about, experienceText) {
        const text = `${title} ${company} ${about} ${experienceText}`.toLowerCase();
        let bestMatch = null;
        let bestCount = 0;
        for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
            let count = 0;
            for (const kw of keywords) {
                if (text.includes(kw))
                    count++;
            }
            if (count > bestCount) {
                bestCount = count;
                bestMatch = industry;
            }
        }
        return bestCount > 0 ? bestMatch : null;
    }
    async scrapeIcp(icpKey) {
        const config = ICP_CONFIGS[icpKey];
        if (!config) {
            const available = Object.keys(ICP_CONFIGS).join(', ');
            this.logger.error(`[ICP] Unknown ICP key "${icpKey}" — available: ${available}`);
            return { scraped: 0, skipped: 0, error: `Unknown ICP. Available: ${available}` };
        }
        this.stopRequested = false;
        this.logger.log(`[ICP] ========== ICP SCRAPE STARTED (NON-STOP) ==========`);
        this.logger.log(`[ICP] Config → ${JSON.stringify({ icpKey, name: config.name, queries: config.queries.length, locations: config.locations.length })}`);
        let totalScraped = 0;
        let totalSkipped = 0;
        for (const query of config.queries) {
            for (const location of config.locations) {
                if (this.stopRequested)
                    break;
                this.logger.log(`[ICP] Running query → ${JSON.stringify({ query, location, icpKey })}`);
                const result = await this.scrapeSearch(query, location, icpKey);
                totalScraped += result.scraped;
                totalSkipped += result.skipped;
            }
            if (this.stopRequested)
                break;
        }
        this.logger.log(`[ICP] ========== ICP SCRAPE COMPLETE → ${JSON.stringify({ icpKey, totalScraped, totalSkipped })} ==========`);
        return { scraped: totalScraped, skipped: totalSkipped };
    }
    async scrapeSearch(query, location = 'United States', icpTag = null) {
        const queries = Array.isArray(query) ? query : [query];
        this.stopRequested = false;
        this.logger.log(`[SCRAPE] ========== SCRAPE SESSION STARTED (NON-STOP MODE) ==========`);
        this.logger.log(`[SCRAPE] Config → ${JSON.stringify({ queries, location, icpTag })}`);
        this.scrapeStatus.isRunning = true;
        this.scrapeStatus.currentQuery = queries[0];
        this.scrapeStatus.currentLocation = location;
        this.scrapeStatus.lastAction = 'Starting scrape session...';
        this.pushLog(`Started with ${queries.length} queries in ${location}`);
        if (!this.page) {
            await this.launchBrowser();
        }
        const loggedIn = await this.checkLogin();
        if (!loggedIn) {
            this.logger.error('[SCRAPE] Login failed — aborting');
            return { scraped: 0, skipped: 0 };
        }
        let grandTotalScraped = 0;
        let grandTotalSkipped = 0;
        let comboIndex = 0;
        const GEO_URNS = {
            'United States': '103644278',
            'United Kingdom': '101165590',
            'Canada': '101174742',
            'Australia': '101452733',
            'Germany': '101282230',
            'France': '105015875',
            'Netherlands': '102890719',
            'UAE': '104305776',
            'Singapore': '102454443',
            'Ireland': '104738515',
            'Sweden': '105117694',
            'Switzerland': '106693272',
            'Italy': '103350119',
            'Spain': '105646813',
            'Europe': '100506914',
            'Pakistan': '101022442',
        };
        const ALL_LOCATIONS = [
            'United States', 'Europe', 'United Kingdom', 'Canada', 'Germany',
            'Netherlands', 'Australia', 'France', 'UAE', 'Singapore',
            'Ireland', 'Sweden', 'Switzerland', 'Italy', 'Spain', 'Pakistan',
        ];
        const locations = [location, ...ALL_LOCATIONS.filter(l => l !== location)];
        const TITLE_VARIATIONS = [
            'CEO', 'CTO', 'Founder', 'Co-Founder', 'COO',
            'Head of Engineering', 'VP of Engineering', 'Managing Partner',
            'Director of Engineering', 'Chief Product Officer',
            'Technical Co-Founder', 'Head of AI', 'Owner',
            'VP of Product', 'Chief Digital Officer',
        ];
        const buildCombo = (idx) => {
            const locationIdx = Math.floor(idx / queries.length) % locations.length;
            const queryIdx = idx % queries.length;
            const loc = locations[locationIdx];
            const geoId = GEO_URNS[loc] || GEO_URNS['United States'];
            const fullCycleSize = queries.length * locations.length;
            let currentQuery = queries[queryIdx];
            if (idx >= fullCycleSize) {
                const variationIdx = Math.floor(idx / fullCycleSize) - 1;
                const variation = TITLE_VARIATIONS[variationIdx % TITLE_VARIATIONS.length];
                const titlePattern = /^(CEO|CTO|COO|Founder|Co-Founder|Owner|Director|Head|VP|Managing Partner|Chief)[^,]*/i;
                if (currentQuery.match(titlePattern)) {
                    currentQuery = currentQuery.replace(titlePattern, variation);
                }
                else {
                    currentQuery = `${variation} ${currentQuery}`;
                }
            }
            return {
                query: currentQuery,
                location: loc,
                geoUrn: encodeURIComponent(`["${geoId}"]`),
            };
        };
        await this.humanBehavior.warmUp(this.page);
        this.sessionManager.startSession();
        while (!this.stopRequested) {
            const combo = buildCombo(comboIndex);
            this.scrapeStatus.currentQuery = combo.query;
            this.scrapeStatus.currentLocation = combo.location;
            this.logger.log(`[SCRAPE] ===== COMBO #${comboIndex + 1}: "${combo.query}" in ${combo.location} =====`);
            this.pushLog(`Query: "${combo.query}" in ${combo.location}`);
            const dailyCheck = this.sessionManager.canViewProfile();
            if (!dailyCheck.allowed && dailyCheck.reason?.includes('Daily')) {
                this.logger.warn(`[SCRAPE] Daily limit reached — waiting 1 hour before continuing`);
                this.scrapeStatus.lastAction = `Daily limit (${this.sessionManager.getStats().dailyLimit}) reached — waiting 1 hour`;
                this.pushLog(`Daily limit reached — waiting 1 hour before continuing...`);
                const hourMs = 60 * 60 * 1000;
                this.scrapeStatus.nextDelayMs = hourMs;
                this.scrapeStatus.nextDelayEnd = new Date(Date.now() + hourMs).toISOString();
                await this.page.waitForTimeout(hourMs);
                this.clearTimer();
                if (this.stopRequested)
                    break;
                this.sessionManager.resetSession();
                this.sessionManager.startSession();
                continue;
            }
            const searchUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(combo.query)}&geoUrn=${combo.geoUrn}&origin=FACETED_SEARCH`;
            this.logger.log(`[SCRAPE] Navigating to search → ${JSON.stringify({ searchUrl })}`);
            await this.page.goto(searchUrl, {
                waitUntil: 'domcontentloaded',
                timeout: 30000,
            });
            await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
            if (await this.detectBlock()) {
                this.pushLog(`Block detected on search page — trying to resolve...`);
                await this.handleBlock();
            }
            let totalScraped = 0;
            let totalSkipped = 0;
            let pageNum = 1;
            const maxPages = parseInt(process.env.MAX_SEARCH_PAGES || '5', 10);
            const actualMaxPages = maxPages - Math.floor(Math.random() * 2);
            this.logger.log(`[SCRAPE] Search config → ${JSON.stringify({
                maxPagesConfig: maxPages,
                actualMaxPages,
                query: combo.query,
                location: combo.location,
            })}`);
            while (!this.stopRequested) {
                const check = this.sessionManager.canViewProfile();
                if (!check.allowed) {
                    this.logger.warn(`[SCRAPE] Session limit hit → ${JSON.stringify({ reason: check.reason })}`);
                    this.scrapeStatus.lastAction = `Session limit: ${check.reason}`;
                    this.pushLog(`Session limit: ${check.reason} — taking 7 min break...`);
                    const breakMs = 7 * 60 * 1000;
                    this.scrapeStatus.nextDelayMs = breakMs;
                    this.scrapeStatus.nextDelayEnd = new Date(Date.now() + breakMs).toISOString();
                    await this.page.waitForTimeout(breakMs);
                    this.clearTimer();
                    if (this.stopRequested)
                        break;
                    this.sessionManager.resetSession();
                    this.sessionManager.startSession();
                    continue;
                }
                this.scrapeStatus.currentPage = pageNum;
                this.pushLog(`Search page ${pageNum}/${actualMaxPages}`);
                this.logger.log(`[SCRAPE] ---- Search Page ${pageNum}/${actualMaxPages} ----`);
                await this.humanBehavior.humanScroll(this.page, 0.8);
                await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
                const profileLinks = await this.page.evaluate(() => {
                    const seen = new Set();
                    const results = [];
                    const allLinks = document.querySelectorAll('a[href*="/in/"]');
                    for (const link of allLinks) {
                        let href = link.href;
                        href = href.split('?')[0].split('#')[0].replace(/\/$/, '');
                        if (href.match(/linkedin\.com\/in\/[a-zA-Z0-9._\-]+$/) &&
                            !seen.has(href)) {
                            seen.add(href);
                            results.push(href);
                        }
                    }
                    return results;
                });
                this.logger.log(`[SCRAPE] Profile links found on page ${pageNum} → ${JSON.stringify({
                    count: profileLinks.length,
                    links: profileLinks.map(l => l.split('/in/')[1] || l),
                })}`);
                for (let idx = 0; idx < profileLinks.length; idx++) {
                    const rawUrl = profileLinks[idx];
                    const profileCheck = this.sessionManager.canViewProfile();
                    if (!profileCheck.allowed) {
                        this.logger.warn(`[SCRAPE] Session limit during loop → ${JSON.stringify({ reason: profileCheck.reason })}`);
                        this.scrapeStatus.lastAction = `Session limit: ${profileCheck.reason}`;
                        this.pushLog(`Session limit: ${profileCheck.reason} — taking break...`);
                        const breakMs = 7 * 60 * 1000;
                        this.scrapeStatus.nextDelayMs = breakMs;
                        this.scrapeStatus.nextDelayEnd = new Date(Date.now() + breakMs).toISOString();
                        await this.page.waitForTimeout(breakMs);
                        this.clearTimer();
                        this.sessionManager.resetSession();
                        this.sessionManager.startSession();
                    }
                    const profileUrl = this.normalizeUrl(rawUrl);
                    if (profileUrl.includes('/in/ACo')) {
                        this.logger.log(`[SCRAPE] SKIP obfuscated URL → ${JSON.stringify({ profileUrl, reason: '/in/ACo pattern' })}`);
                        totalSkipped++;
                        continue;
                    }
                    const exists = await this.prisma.client.lead.findFirst({
                        where: {
                            OR: [
                                { linkedinUrl: profileUrl },
                                { linkedinUrl: profileUrl + '/' },
                            ],
                        },
                    });
                    if (exists) {
                        this.logger.log(`[SCRAPE] SKIP duplicate in DB → ${JSON.stringify({
                            profileUrl,
                            existingId: exists.id,
                            existingName: exists.name,
                        })}`);
                        totalSkipped++;
                        continue;
                    }
                    if (Math.random() < 0.6) {
                        await this.humanBehavior.humanMouseMove(this.page);
                    }
                    this.scrapeStatus.currentProfile = profileUrl.split('/in/')[1] || profileUrl;
                    this.scrapeStatus.currentProfileIndex = idx + 1;
                    this.scrapeStatus.totalProfilesOnPage = profileLinks.length;
                    this.scrapeStatus.lastAction = `Visiting profile ${idx + 1}/${profileLinks.length}`;
                    this.pushLog(`Visiting: ${profileUrl.split('/in/')[1] || profileUrl}`);
                    this.logger.log(`[SCRAPE] Visiting profile ${idx + 1}/${profileLinks.length} → ${JSON.stringify({ profileUrl })}`);
                    const lead = await this.scrapeProfile(profileUrl, icpTag);
                    if (lead) {
                        totalScraped++;
                        this.sessionManager.recordSuccess();
                        this.scrapeStatus.lastAction = `SAVED: ${lead.name}`;
                        this.pushLog(`SAVED #${totalScraped}: ${lead.name} | ${lead.email || 'no email'} | ${lead.company || 'no company'}`);
                        this.logger.log(`[SCRAPE] ✓ SAVED lead #${totalScraped} → ${JSON.stringify({
                            id: lead.id,
                            name: lead.name,
                            title: lead.title,
                            company: lead.company,
                            location: lead.location,
                            email: lead.email || 'none',
                            emailVerified: lead.emailVerified,
                            linkedinUrl: lead.linkedinUrl,
                        })}`);
                    }
                    else if (await this.detectBlock()) {
                        this.logger.warn(`[SCRAPE] Profile returned null + block detected`);
                        this.pushLog(`Block detected — trying to resolve...`);
                        await this.handleBlock();
                    }
                    else {
                        this.logger.log(`[SCRAPE] Profile returned null (junk/duplicate/error) → ${JSON.stringify({ profileUrl })}`);
                    }
                }
                pageNum++;
                if (pageNum > actualMaxPages) {
                    this.logger.log(`[SCRAPE] All ${actualMaxPages} pages done for "${combo.query}" in ${combo.location} — moving to next`);
                    this.pushLog(`All pages done — moving to next query/location`);
                    break;
                }
                this.scrapeStatus.lastAction = `Moving to page ${pageNum}`;
                this.pushLog(`Moving to search page ${pageNum}...`);
                this.logger.log(`[SCRAPE] Moving to page ${pageNum} — no delay`);
                let navigated = false;
                try {
                    const nextBtn = await this.page.$('button[aria-label="Next"]');
                    if (nextBtn) {
                        this.logger.log(`[SCRAPE] Found "Next" button — clicking`);
                        await this.humanBehavior.humanMouseMove(this.page);
                        await nextBtn.click();
                        await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
                        navigated = true;
                        this.logger.log(`[SCRAPE] Navigated to page ${pageNum} via button click`);
                    }
                }
                catch (error) {
                    this.logger.warn(`[SCRAPE] Next button click failed → ${JSON.stringify({ error: error.message })}`);
                }
                if (!navigated) {
                    const nextUrl = `${searchUrl}&page=${pageNum}`;
                    this.logger.log(`[SCRAPE] Fallback: direct URL navigation → ${JSON.stringify({ nextUrl })}`);
                    await this.page.goto(nextUrl, {
                        waitUntil: 'domcontentloaded',
                        timeout: 30000,
                    });
                }
                await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
                if (await this.detectBlock()) {
                    this.pushLog(`Block detected after page navigation — trying to resolve...`);
                    await this.handleBlock();
                }
            }
            grandTotalScraped += totalScraped;
            grandTotalSkipped += totalSkipped;
            this.scrapeStatus.currentProfile = null;
            this.pushLog(`"${combo.query}" in ${combo.location} done: ${totalScraped} saved, ${totalSkipped} skipped`);
            this.logger.log(`[SCRAPE] ===== COMBO COMPLETE → ${JSON.stringify({ query: combo.query, location: combo.location, totalScraped, totalSkipped })} =====`);
            comboIndex++;
            const nextCombo = buildCombo(comboIndex);
            this.logger.log(`[SCRAPE] Next → "${nextCombo.query}" in ${nextCombo.location}`);
        }
        const result = { scraped: grandTotalScraped, skipped: grandTotalSkipped, combosCycled: comboIndex };
        this.scrapeStatus.isRunning = false;
        this.scrapeStatus.currentProfile = null;
        this.scrapeStatus.lastAction = `Stopped: ${grandTotalScraped} scraped, ${grandTotalSkipped} skipped`;
        this.scrapeStatus.nextDelayEnd = null;
        this.pushLog(`Stopped: ${grandTotalScraped} total saved, ${grandTotalSkipped} skipped`);
        this.logger.log(`[SCRAPE] ========== NON-STOP SCRAPE COMPLETE ==========`);
        this.logger.log(`[SCRAPE] Final result → ${JSON.stringify(result)}`);
        return result;
    }
    async scrapeProfile(profileUrl, icpTag = null) {
        const delay = this.humanBehavior.getProfileDelay();
        const profileStartTime = Date.now();
        try {
            this.scrapeStatus.nextDelayMs = delay;
            this.scrapeStatus.nextDelayEnd = new Date(profileStartTime + delay).toISOString();
            this.pushLog(`Timer: ${(delay / 60000).toFixed(1)} min for this profile`);
            this.logger.log(`[PROFILE] Timer started → ${JSON.stringify({
                delayMs: delay,
                delayMinutes: (delay / 60000).toFixed(1),
                profileUrl,
            })}`);
            this.logger.log(`[PROFILE] Loading → ${JSON.stringify({ profileUrl })}`);
            await this.page.goto(profileUrl, {
                waitUntil: 'domcontentloaded',
                timeout: 30000,
            });
            await this.page.waitForTimeout(this.humanBehavior.getSmallDelay());
            if (await this.detectBlock()) {
                this.logger.warn(`[PROFILE] Block detected on profile page → ${JSON.stringify({ profileUrl })}`);
                this.clearTimer();
                return null;
            }
            const pageTitle = await this.page.title();
            this.logger.log(`[PROFILE] Page loaded → ${JSON.stringify({ pageTitle, url: this.page.url() })}`);
            if (JUNK_NAMES.some((junk) => pageTitle.includes(junk))) {
                this.logger.warn(`[PROFILE] Junk page detected → ${JSON.stringify({ pageTitle, profileUrl })}`);
                this.clearTimer();
                return null;
            }
            let name = null;
            if (pageTitle.includes('|')) {
                name = pageTitle.split('|')[0].trim();
            }
            if (!name || name.length < 2 || JUNK_NAMES.includes(name)) {
                this.logger.warn(`[PROFILE] Invalid name → ${JSON.stringify({ name, pageTitle, profileUrl })}`);
                this.clearTimer();
                return null;
            }
            this.logger.log(`[PROFILE] Profile confirmed: ${name} — timer running`);
            const jsonLd = await this.page.evaluate(() => {
                try {
                    const script = document.querySelector('script[type="application/ld+json"]');
                    return script ? JSON.parse(script.textContent || '{}') : null;
                }
                catch {
                    return null;
                }
            });
            this.logger.log(`[PROFILE] JSON-LD data → ${JSON.stringify(jsonLd)}`);
            let profilePhotoUrl = await this.page.evaluate(() => {
                const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
                if (ogImage && ogImage.includes('licdn.com'))
                    return ogImage;
                const imgs = Array.from(document.querySelectorAll('img'));
                let bestSrc = null;
                let bestSize = 0;
                for (const img of imgs) {
                    const src = img.src || '';
                    if (src.includes('profile-displayphoto') || src.includes('profile-framedphoto')) {
                        const size = Math.max(img.naturalWidth || 0, img.width || 0);
                        if (size > bestSize) {
                            bestSize = size;
                            bestSrc = src;
                        }
                    }
                }
                if (bestSrc)
                    return bestSrc;
                for (const img of imgs) {
                    const src = img.src || '';
                    if (src.includes('licdn.com') && !src.includes('logo') && !src.includes('icon') &&
                        img.width > 100 && img.height > 100) {
                        return src;
                    }
                }
                return null;
            });
            this.logger.log(`[PROFILE] Profile photo → ${JSON.stringify({ profilePhotoUrl: profilePhotoUrl ? profilePhotoUrl.substring(0, 100) + '...' : null })}`);
            this.logger.log(`[PROFILE] Starting full page scroll to load all sections...`);
            await this.humanBehavior.fullPageScroll(this.page);
            if (Math.random() < 0.6) {
                await this.humanBehavior.humanMouseMove(this.page);
            }
            await this.humanBehavior.humanDwell(this.page);
            const bodyText = await this.page.evaluate(() => document.body.innerText);
            this.logger.log(`[PROFILE] Body text extracted → ${JSON.stringify({ textLength: bodyText.length })}`);
            const lines = bodyText
                .split('\n')
                .map((l) => l.trim())
                .filter((l) => l.length > 0);
            let title = null;
            let location = null;
            const nameIdx = lines.findIndex((l) => name && l.includes(name));
            if (nameIdx >= 0) {
                for (let i = nameIdx + 1; i < Math.min(nameIdx + 8, lines.length); i++) {
                    const line = lines[i];
                    if (['Connect', 'Message', 'More', 'Follow', 'Pending'].includes(line))
                        continue;
                    if (line.includes('connections') || line.includes('followers') || line.includes('Contact info'))
                        continue;
                    if (line.includes('Enhance profile') || line.includes('Add section'))
                        continue;
                    if (!title && line.length > 3) {
                        title = line;
                    }
                    else if (!location && title && line.length < 80 && (line.match(/^[A-Z][a-z]+(?:\s[A-Z][a-z]+)*,\s[A-Z]/) ||
                        line.includes('Metropolitan') ||
                        line.includes('Greater') ||
                        line.includes('United States') ||
                        line.includes('Area') ||
                        line.match(/^[A-Z][a-z]+,\s[A-Z]{2}/) ||
                        line.match(/^[A-Z][a-z]+,\s[A-Z][a-z]+/) ||
                        line.match(/·\s*(Remote|Hybrid|On-site)/)) && !line.match(/CEO|CTO|Founder|Director|Manager|Engineer|at\s/i)) {
                        location = line;
                    }
                }
            }
            this.logger.log(`[PROFILE] Title & Location → ${JSON.stringify({ title, location, nameFoundAtLine: nameIdx })}`);
            let company = null;
            if (jsonLd?.worksFor?.name) {
                company = jsonLd.worksFor.name;
            }
            else if (jsonLd?.affiliation?.name) {
                company = jsonLd.affiliation.name;
            }
            if (!company && title) {
                const atMatch = title.match(/(?:at|@)\s+([^,|.\n]+)/i);
                const pipeMatch = title.match(/\|\s*([^,|.\n]+)/);
                const ofMatch = title.match(/\bof\s+([A-Z][^,|.\n]+)/);
                const directMatch = title.match(/(?:Founder|Co-Founder|CEO|Owner|President)\s+([A-Z][^,|.\n]{2,})/i);
                if (atMatch)
                    company = atMatch[1].trim();
                else if (pipeMatch)
                    company = pipeMatch[1].trim();
                else if (ofMatch)
                    company = ofMatch[1].trim();
                else if (directMatch)
                    company = directMatch[1].trim();
            }
            if (!company) {
                const expIdx = lines.findIndex((l) => l === 'Experience');
                if (expIdx >= 0) {
                    for (let i = expIdx + 1; i < Math.min(expIdx + 6, lines.length); i++) {
                        const line = lines[i];
                        if (['Education', 'Skills', 'Licenses', 'Certifications'].includes(line))
                            break;
                        if (line.length > 2 && line.length < 80 && !line.match(/^\d/) && !line.includes('·')) {
                            company = line;
                            break;
                        }
                    }
                }
            }
            if (company) {
                company = company.replace(/^[\|,\s]+/, '').replace(/[.\s]+$/, '').trim();
            }
            this.logger.log(`[PROFILE] Company → ${JSON.stringify({ company, source: jsonLd?.worksFor ? 'JSON-LD' : 'title/experience' })}`);
            let about = null;
            const aboutIdx = lines.findIndex((l) => l === 'About');
            if (aboutIdx >= 0) {
                const aboutLines = [];
                for (let i = aboutIdx + 1; i < Math.min(aboutIdx + 10, lines.length); i++) {
                    const line = lines[i];
                    if (['Experience', 'Education', 'Skills', 'Activity', 'Featured'].includes(line))
                        break;
                    if (line.length > 10 && !line.includes('see more') && !line.includes('Show all')) {
                        aboutLines.push(line);
                    }
                }
                about = aboutLines.join(' ').trim() || null;
            }
            this.logger.log(`[PROFILE] About → ${JSON.stringify({ aboutLength: about?.length || 0 })}`);
            const connMatch = bodyText.match(/(\d[\d,]*\+?)\s*connections/i);
            const followMatch = bodyText.match(/([\d,]+K?)\s*followers/i);
            const connectionCount = connMatch ? connMatch[1] : null;
            const followerCount = followMatch ? followMatch[1] : null;
            this.logger.log(`[PROFILE] Connections → ${JSON.stringify({ connectionCount, followerCount })}`);
            const experience = [];
            const expIdx = lines.findIndex((l) => l === 'Experience');
            if (expIdx >= 0) {
                const sectionHeaders = ['Education', 'Skills', 'Licenses', 'Certifications', 'Honors', 'Publications', 'Volunteering', 'Courses'];
                const datePattern = /(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}\s*[-–]/;
                const durationOnlyPattern = /^(?:Full-time|Part-time|Contract|Freelance|Internship|Self-employed)?\s*·?\s*\d+\s*(?:yr|mo)/i;
                const skipPatterns = /^(Full-time|Part-time|Contract|Freelance|Internship|Self-employed|Show \d|logo$)/i;
                const expLines = [];
                for (let i = expIdx + 1; i < Math.min(expIdx + 50, lines.length); i++) {
                    if (sectionHeaders.includes(lines[i]))
                        break;
                    expLines.push(lines[i]);
                }
                this.logger.log(`[PROFILE] Experience raw lines → ${JSON.stringify(expLines.slice(0, 20))}`);
                for (let i = 0; i < expLines.length && experience.length < 5; i++) {
                    const line = expLines[i];
                    if (line.match(datePattern)) {
                        const expTitle = (i > 0 && !expLines[i - 1].match(datePattern) && !expLines[i - 1].match(skipPatterns))
                            ? expLines[i - 1] : '';
                        let expLocation = '';
                        if (i + 1 < expLines.length) {
                            const nextLine = expLines[i + 1];
                            if (nextLine.match(/,/) && nextLine.length < 80 && !nextLine.match(datePattern)) {
                                expLocation = nextLine;
                            }
                        }
                        let expCompany = '';
                        for (let j = i - 1; j >= Math.max(0, i - 4); j--) {
                            const prev = expLines[j];
                            if (prev.match(durationOnlyPattern) || prev.match(skipPatterns))
                                continue;
                            if (prev.match(datePattern))
                                break;
                            if (prev.length > 2 && prev.length < 80 && prev !== expTitle) {
                                expCompany = prev;
                                break;
                            }
                        }
                        if (expTitle && expTitle.length > 2) {
                            experience.push({
                                title: expTitle,
                                company: expCompany,
                                duration: line,
                                location: expLocation,
                            });
                        }
                    }
                }
            }
            this.logger.log(`[PROFILE] Experience → ${JSON.stringify(experience)}`);
            const education = [];
            const eduIdx = lines.findIndex((l) => l === 'Education');
            if (eduIdx >= 0) {
                const sectionHeaders = ['Skills', 'Licenses', 'Certifications', 'Honors', 'Publications', 'Volunteering', 'Activity', 'Interests'];
                const eduLines = [];
                for (let i = eduIdx + 1; i < Math.min(eduIdx + 30, lines.length); i++) {
                    if (sectionHeaders.includes(lines[i]))
                        break;
                    eduLines.push(lines[i]);
                }
                this.logger.log(`[PROFILE] Education raw lines → ${JSON.stringify(eduLines.slice(0, 15))}`);
                const yearPattern = /\d{4}\s*[-–]\s*(?:\d{4}|Present)/;
                for (let i = 0; i < eduLines.length && education.length < 3; i++) {
                    if (eduLines[i].match(yearPattern)) {
                        const school = (i >= 2) ? eduLines[i - 2] : (i >= 1 ? eduLines[i - 1] : '');
                        const degree = (i >= 2) ? eduLines[i - 1] : '';
                        if (school && school.length > 2 && !school.match(/^(Show|logo|Activities|Grade)/i)) {
                            education.push({
                                school,
                                degree,
                                dates: eduLines[i],
                            });
                        }
                    }
                }
            }
            this.logger.log(`[PROFILE] Education → ${JSON.stringify(education)}`);
            const skills = [];
            const skillsIdx = lines.findIndex((l) => l === 'Skills');
            if (skillsIdx >= 0) {
                const sectionHeaders = ['Honors', 'Publications', 'Volunteering', 'Activity', 'Interests', 'Courses', 'Recommendations', 'People also viewed'];
                for (let i = skillsIdx + 1; i < Math.min(skillsIdx + 40, lines.length); i++) {
                    const line = lines[i];
                    if (sectionHeaders.includes(line))
                        break;
                    if (line.length > 1 &&
                        line.length < 50 &&
                        !line.match(/^\d+$/) &&
                        !line.match(/endorsed/i) &&
                        !line.match(/endorsement/i) &&
                        !line.includes('Show all') &&
                        !line.includes('Add skill') &&
                        !line.includes('Demonstrate') &&
                        !line.includes('Take skill') &&
                        !line.includes('See more') &&
                        !line.includes('in the last') &&
                        !line.match(/^\d+ person/) &&
                        !line.match(/^(Full-time|Part-time)/)) {
                        if (!skills.includes(line)) {
                            skills.push(line);
                        }
                        if (skills.length >= 10)
                            break;
                    }
                }
            }
            this.logger.log(`[PROFILE] Skills → ${JSON.stringify(skills)}`);
            let websiteUrl = null;
            const urlMatches = bodyText.match(/https?:\/\/(?!.*linkedin\.com)[^\s,)'"]+/g);
            if (urlMatches) {
                websiteUrl = urlMatches[0] || null;
            }
            this.logger.log(`[PROFILE] Website → ${JSON.stringify({ websiteUrl })}`);
            let email = null;
            const emailMatch = bodyText.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
            if (emailMatch) {
                email = emailMatch.find((e) => !e.includes('linkedin.com') &&
                    !e.includes('example.com') &&
                    !e.includes('sentry') &&
                    !e.includes('licdn.com') &&
                    e.includes('.')) || null;
            }
            this.logger.log(`[PROFILE] Email → ${JSON.stringify({ email: email || 'none' })}`);
            let phone = null;
            let companyWebsite = null;
            try {
                const contactLink = await this.page.$('a[href*="/overlay/contact-info/"]');
                if (contactLink) {
                    this.logger.log(`[PROFILE] Opening contact info overlay...`);
                    await this.humanBehavior.humanMouseMove(this.page);
                    await this.page.waitForTimeout(1000 + Math.random() * 1500);
                    await contactLink.click();
                    await this.page.waitForTimeout(2000 + Math.random() * 2000);
                    const overlayText = await this.page.evaluate(() => document.body.innerText);
                    const contactIdx = overlayText.indexOf('Contact info');
                    const contactSnippet = contactIdx >= 0 ? overlayText.substring(contactIdx, contactIdx + 500) : overlayText.substring(0, 500);
                    this.logger.log(`[PROFILE] Contact info overlay raw → ${JSON.stringify({ length: overlayText.length, snippet: contactSnippet })}`);
                    const overlayEmailMatch = overlayText.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
                    if (overlayEmailMatch) {
                        const overlayEmail = overlayEmailMatch.find((e) => !e.includes('linkedin.com') &&
                            !e.includes('example.com') &&
                            !e.includes('sentry') &&
                            !e.includes('licdn.com') &&
                            e.includes('.')) || null;
                        if (overlayEmail) {
                            email = overlayEmail;
                            this.logger.log(`[PROFILE] Email from contact overlay → ${JSON.stringify({ email })}`);
                        }
                    }
                    const phoneMatch = overlayText.match(/(\+?\d[\d\s().-]{7,}\d)/g);
                    if (phoneMatch) {
                        phone = phoneMatch.find((p) => p.replace(/\D/g, '').length >= 7) || null;
                        if (phone) {
                            phone = phone.trim();
                            this.logger.log(`[PROFILE] Phone from contact overlay → ${JSON.stringify({ phone })}`);
                        }
                    }
                    const overlayLines = overlayText.split('\n').map((l) => l.trim());
                    for (const line of overlayLines) {
                        const domainMatch = line.match(/^([\w.-]+\.\w{2,})\s*(?:\((.*?)\))?$/);
                        if (domainMatch && !domainMatch[1].includes('linkedin.com') && !line.includes('@')) {
                            const url = 'https://' + domainMatch[1];
                            const label = (domainMatch[2] || '').toLowerCase();
                            if (label.includes('company') || label.includes('business') || label.includes('work')) {
                                companyWebsite = url;
                                this.logger.log(`[PROFILE] Company website from overlay → ${JSON.stringify({ companyWebsite, rawLine: line })}`);
                            }
                            else {
                                websiteUrl = url;
                                this.logger.log(`[PROFILE] Personal website from overlay → ${JSON.stringify({ websiteUrl, rawLine: line })}`);
                            }
                            if (!label && !companyWebsite) {
                                companyWebsite = url;
                            }
                        }
                    }
                    if (!websiteUrl && !companyWebsite) {
                        const overlayUrlMatch = overlayText.match(/https?:\/\/(?!.*linkedin\.com)[^\s,)'"]+/g);
                        if (overlayUrlMatch) {
                            websiteUrl = overlayUrlMatch[0] || null;
                            this.logger.log(`[PROFILE] Website URL from contact overlay → ${JSON.stringify({ websiteUrl })}`);
                        }
                    }
                    await this.page.keyboard.press('Escape');
                    await this.page.waitForTimeout(1000 + Math.random() * 1000);
                    this.logger.log(`[PROFILE] Contact info overlay closed`);
                }
                else {
                    this.logger.log(`[PROFILE] No contact info link found on profile`);
                }
            }
            catch (err) {
                this.logger.warn(`[PROFILE] Contact overlay extraction failed (non-critical) → ${JSON.stringify({ error: err.message })}`);
                try {
                    await this.page.keyboard.press('Escape');
                }
                catch { }
            }
            let companySize = null;
            const sizeMatch = bodyText.match(/(\d[\d,]*\s*[-–]\s*\d[\d,]*)\s*employees/i);
            if (sizeMatch) {
                companySize = sizeMatch[1].replace(/\s/g, '') + ' employees';
                this.logger.log(`[PROFILE] Company size → ${JSON.stringify({ companySize })}`);
            }
            const experienceText = experience.map((e) => `${e.title} ${e.company}`).join(' ');
            const industry = this.classifyIndustry(title || '', company || '', about || '', experienceText);
            this.logger.log(`[PROFILE] Industry → ${JSON.stringify({ industry: industry || 'unclassified' })}`);
            this.logger.log(`[PROFILE] ===== EXTRACTION COMPLETE → ${JSON.stringify({
                name,
                title,
                company,
                location,
                industry: industry || 'unclassified',
                companySize: companySize || 'unknown',
                icpTag: icpTag || 'manual',
                aboutLength: about?.length || 0,
                email: email || 'none',
                phone: phone || 'none',
                companyWebsite: companyWebsite || 'none',
                profilePhotoUrl: profilePhotoUrl ? 'yes' : 'no',
                connectionCount,
                followerCount,
                experienceCount: experience.length,
                educationCount: education.length,
                skillsCount: skills.length,
                websiteUrl: websiteUrl || 'none',
            })} =====`);
            const shouldFollow = Math.random() < 0.067 && this.sessionManager.canFollow();
            if (shouldFollow) {
                try {
                    const followBtn = await this.page.$('button[aria-label*="Follow"]');
                    if (followBtn) {
                        const btnText = await followBtn.evaluate(el => el.textContent?.trim() || '');
                        if (btnText.includes('Follow') && !btnText.includes('Following') && !btnText.includes('Unfollow')) {
                            this.logger.log(`[PROFILE] Following profile → ${JSON.stringify({ name, reason: 'random human behavior' })}`);
                            await this.humanBehavior.humanMouseMove(this.page);
                            await this.page.waitForTimeout(1500 + Math.random() * 2000);
                            await followBtn.click();
                            await this.page.waitForTimeout(2000 + Math.random() * 3000);
                            this.sessionManager.recordFollow();
                            this.logger.log(`[PROFILE] Follow clicked successfully → ${JSON.stringify({ name })}`);
                        }
                    }
                }
                catch (err) {
                    this.logger.warn(`[PROFILE] Follow action failed (non-critical) → ${JSON.stringify({ name, error: err.message })}`);
                }
            }
            let emailVerified = false;
            if (email) {
                this.logger.log(`[PROFILE] Verifying email → ${JSON.stringify({ email })}`);
                emailVerified = await this.emailVerify.verify(email);
                this.logger.log(`[PROFILE] Email verification result → ${JSON.stringify({ email, emailVerified })}`);
            }
            this.logger.log(`[PROFILE] Saving to database...`);
            const lead = await this.prisma.client.lead.create({
                data: {
                    name,
                    title: title || null,
                    company: company || null,
                    location: location || null,
                    about: about || null,
                    linkedinUrl: profileUrl,
                    email: email || null,
                    emailVerified,
                    phone: phone || null,
                    profilePhotoUrl: profilePhotoUrl || null,
                    connectionCount: connectionCount || null,
                    followerCount: followerCount || null,
                    experience: experience.length > 0 ? experience : undefined,
                    education: education.length > 0 ? education : undefined,
                    skills: skills,
                    websiteUrl: websiteUrl || null,
                    companyWebsite: companyWebsite || null,
                    industry: industry || null,
                    companySize: companySize || null,
                    icpTag: icpTag || null,
                },
            });
            this.logger.log(`[PROFILE] Saved to DB → ${JSON.stringify({
                id: lead.id,
                name: lead.name,
                linkedinUrl: lead.linkedinUrl,
            })}`);
            await this.waitRemainingTimer(profileStartTime, delay);
            return lead;
        }
        catch (error) {
            this.logger.error(`[PROFILE] Error scraping → ${JSON.stringify({
                profileUrl,
                error: error.message,
                stack: error.stack?.split('\n').slice(0, 3).join(' | '),
            })}`);
            this.sessionManager.recordError();
            this.clearTimer();
            return null;
        }
    }
    async getAllLeads() {
        return this.prisma.client.lead.findMany({
            orderBy: { scrapedAt: 'desc' },
        });
    }
    async getStats() {
        const total = await this.prisma.client.lead.count();
        const withEmail = await this.prisma.client.lead.count({
            where: { email: { not: null } },
        });
        const verified = await this.prisma.client.lead.count({
            where: { emailVerified: true },
        });
        return { total, withEmail, verified };
    }
};
exports.ScraperService = ScraperService;
exports.ScraperService = ScraperService = ScraperService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        email_verify_service_1.EmailVerifyService,
        human_behavior_service_1.HumanBehaviorService,
        session_manager_service_1.SessionManagerService])
], ScraperService);
//# sourceMappingURL=scraper.service.js.map