import { PrismaService } from './prisma.service';
import { EmailVerifyService } from './email-verify.service';
import { HumanBehaviorService } from './human-behavior.service';
import { SessionManagerService } from './session-manager.service';
export declare class ScraperService {
    private prisma;
    private emailVerify;
    private humanBehavior;
    private sessionManager;
    private readonly logger;
    private context;
    private page;
    private stopRequested;
    private scrapeStatus;
    constructor(prisma: PrismaService, emailVerify: EmailVerifyService, humanBehavior: HumanBehaviorService, sessionManager: SessionManagerService);
    getStatus(): {
        isRunning: boolean;
        currentProfile: string | null;
        currentProfileIndex: number;
        totalProfilesOnPage: number;
        currentQuery: string | null;
        currentLocation: string | null;
        currentPage: number;
        lastAction: string;
        nextDelayMs: number;
        nextDelayEnd: string | null;
        logs: string[];
    };
    private pushLog;
    private normalizeUrl;
    launchBrowser(): Promise<void>;
    closeBrowser(): Promise<void>;
    private detectBlock;
    private handleBlock;
    private clearTimer;
    private waitRemainingTimer;
    checkLogin(): Promise<boolean>;
    private classifyIndustry;
    scrapeIcp(icpKey: string): Promise<{
        scraped: number;
        skipped: number;
        error: string;
    } | {
        scraped: number;
        skipped: number;
        error?: undefined;
    }>;
    scrapeSearch(query: string | string[], location?: string, icpTag?: string | null): Promise<{
        scraped: number;
        skipped: number;
        combosCycled: number;
    } | {
        scraped: number;
        skipped: number;
    }>;
    private scrapeProfile;
    getAllLeads(): Promise<{
        title: string | null;
        education: import("@prisma/client/runtime/client").JsonValue | null;
        industry: string | null;
        id: number;
        name: string;
        company: string | null;
        location: string | null;
        about: string | null;
        linkedinUrl: string;
        email: string | null;
        emailVerified: boolean;
        phone: string | null;
        companyWebsite: string | null;
        profilePhotoUrl: string | null;
        connectionCount: string | null;
        followerCount: string | null;
        experience: import("@prisma/client/runtime/client").JsonValue | null;
        skills: string[];
        websiteUrl: string | null;
        companySize: string | null;
        icpTag: string | null;
        scrapedAt: Date;
    }[]>;
    getStats(): Promise<{
        total: number;
        withEmail: number;
        verified: number;
    }>;
}
