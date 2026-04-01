import { ScraperService } from './scraper.service';
import { SessionManagerService } from './session-manager.service';
export declare class AppController {
    private readonly scraper;
    private readonly sessionManager;
    private readonly logger;
    constructor(scraper: ScraperService, sessionManager: SessionManagerService);
    scrape(query?: string, location?: string): Promise<{
        status: string;
        message: string;
        queries: string[];
    }>;
    scrapeIcp(icp?: string): Promise<{
        status: string;
        message: string;
        availableIcps: string[];
    }>;
    getLeads(): Promise<{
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
        session: {
            profilesViewedToday: number;
            dailyLimit: number;
            sessionProfileCount: number;
            sessionMaxProfiles: number;
            sessionElapsedSeconds: number;
            sessionDurationMinutes: number;
            consecutiveErrors: number;
        };
        total: number;
        withEmail: number;
        verified: number;
    }>;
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
    stop(): Promise<{
        status: string;
    }>;
}
