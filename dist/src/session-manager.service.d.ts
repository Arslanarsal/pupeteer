export declare class SessionManagerService {
    private readonly logger;
    private profilesViewedToday;
    private sessionProfileCount;
    private sessionStartTime;
    private consecutiveErrors;
    private followsThisSession;
    private maxFollowsPerSession;
    private todayDate;
    private get dailyLimit();
    private get sessionMaxProfiles();
    private get sessionDurationMinutes();
    startSession(): void;
    canViewProfile(): {
        allowed: boolean;
        reason?: string;
    };
    recordSuccess(): void;
    canFollow(): boolean;
    recordFollow(): void;
    recordError(): void;
    getBackoffDelay(): number;
    resetSession(): void;
    getStats(): {
        profilesViewedToday: number;
        dailyLimit: number;
        sessionProfileCount: number;
        sessionMaxProfiles: number;
        sessionElapsedSeconds: number;
        sessionDurationMinutes: number;
        consecutiveErrors: number;
    };
}
