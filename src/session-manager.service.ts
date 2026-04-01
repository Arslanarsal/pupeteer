import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SessionManagerService {
  private readonly logger = new Logger(SessionManagerService.name);

  private profilesViewedToday = 0;
  private sessionProfileCount = 0;
  private sessionStartTime: Date | null = null;
  private consecutiveErrors = 0;
  private followsThisSession = 0;
  private maxFollowsPerSession = 3;
  private todayDate: string = '';

  private get dailyLimit(): number {
    return parseInt(process.env.DAILY_PROFILE_LIMIT || '80', 10);
  }

  private get sessionMaxProfiles(): number {
    return parseInt(process.env.SESSION_MAX_PROFILES || '25', 10);
  }

  private get sessionDurationMinutes(): number {
    return parseInt(process.env.SESSION_DURATION_MINUTES || '30', 10);
  }

  /** Start a new scraping session */
  startSession(): void {
    const today = new Date().toISOString().split('T')[0];
    if (today !== this.todayDate) {
      this.profilesViewedToday = 0;
      this.todayDate = today;
      this.logger.log(`[SESSION] New day detected → ${JSON.stringify({ date: today, dailyCountReset: true })}`);
    }

    this.sessionProfileCount = 0;
    this.sessionStartTime = new Date();
    this.consecutiveErrors = 0;
    this.followsThisSession = 0;

    this.logger.log(`[SESSION] Session started → ${JSON.stringify({
      date: this.todayDate,
      profilesViewedToday: this.profilesViewedToday,
      dailyLimit: this.dailyLimit,
      sessionMaxProfiles: this.sessionMaxProfiles,
      sessionDurationMinutes: this.sessionDurationMinutes,
      sessionStartTime: this.sessionStartTime.toISOString(),
      maxFollowsPerSession: this.maxFollowsPerSession,
    })}`);
  }

  /** Check if we can view another profile */
  canViewProfile(): { allowed: boolean; reason?: string } {
    const elapsed = this.sessionStartTime
      ? Math.round((Date.now() - this.sessionStartTime.getTime()) / 1000)
      : 0;

    const state = {
      profilesViewedToday: this.profilesViewedToday,
      dailyLimit: this.dailyLimit,
      sessionProfileCount: this.sessionProfileCount,
      sessionMaxProfiles: this.sessionMaxProfiles,
      sessionElapsedSeconds: elapsed,
      sessionMaxSeconds: this.sessionDurationMinutes * 60,
      consecutiveErrors: this.consecutiveErrors,
    };

    // Daily limit
    if (this.profilesViewedToday >= this.dailyLimit) {
      const result = { allowed: false, reason: `Daily limit reached (${this.dailyLimit} profiles). Try again tomorrow.` };
      this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
      return result;
    }

    // Session profile limit
    if (this.sessionProfileCount >= this.sessionMaxProfiles) {
      const result = { allowed: false, reason: `Session limit reached (${this.sessionMaxProfiles} profiles). Taking a break...` };
      this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
      return result;
    }

    // Session duration
    if (this.sessionStartTime) {
      const elapsedMs = Date.now() - this.sessionStartTime.getTime();
      const maxMs = this.sessionDurationMinutes * 60 * 1000;
      if (elapsedMs > maxMs) {
        const result = { allowed: false, reason: `Session duration exceeded (${this.sessionDurationMinutes} min). Taking a break...` };
        this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
        return result;
      }
    }

    // Too many consecutive errors
    if (this.consecutiveErrors >= 5) {
      const result = { allowed: false, reason: 'Too many consecutive errors. Stopping to protect account.' };
      this.logger.error(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
      return result;
    }

    this.logger.debug(`[SESSION] canViewProfile → ALLOWED → ${JSON.stringify(state)}`);
    return { allowed: true };
  }

  /** Record a successful profile scrape */
  recordSuccess(): void {
    this.profilesViewedToday++;
    this.sessionProfileCount++;
    this.consecutiveErrors = 0;

    this.logger.log(`[SESSION] Profile scraped successfully → ${JSON.stringify({
      profilesViewedToday: this.profilesViewedToday,
      dailyLimit: this.dailyLimit,
      sessionProfileCount: this.sessionProfileCount,
      sessionMaxProfiles: this.sessionMaxProfiles,
      consecutiveErrors: this.consecutiveErrors,
    })}`);
  }

  /** Check if we can follow a profile */
  canFollow(): boolean {
    const allowed = this.followsThisSession < this.maxFollowsPerSession;
    this.logger.debug(`[SESSION] canFollow → ${JSON.stringify({
      allowed,
      followsThisSession: this.followsThisSession,
      maxFollowsPerSession: this.maxFollowsPerSession,
    })}`);
    return allowed;
  }

  /** Record a follow action */
  recordFollow(): void {
    this.followsThisSession++;
    this.logger.log(`[SESSION] Follow recorded → ${JSON.stringify({
      followsThisSession: this.followsThisSession,
      maxFollowsPerSession: this.maxFollowsPerSession,
    })}`);
  }

  /** Record an error */
  recordError(): void {
    this.consecutiveErrors++;
    this.logger.warn(`[SESSION] Error recorded → ${JSON.stringify({
      consecutiveErrors: this.consecutiveErrors,
      maxBeforeStop: 5,
      profilesViewedToday: this.profilesViewedToday,
    })}`);
  }

  /** Get exponential backoff delay based on consecutive errors */
  getBackoffDelay(): number {
    const delays = [60_000, 300_000, 900_000, 1_800_000]; // 1min, 5min, 15min, 30min
    const idx = Math.min(this.consecutiveErrors - 1, delays.length - 1);
    const delay = delays[Math.max(0, idx)];

    this.logger.warn(`[SESSION] Backoff delay → ${JSON.stringify({
      consecutiveErrors: this.consecutiveErrors,
      backoffDelaySeconds: delay / 1000,
      backoffDelayMinutes: (delay / 60000).toFixed(1),
      delaySchedule: '1min → 5min → 15min → 30min',
    })}`);
    return delay;
  }

  /** Reset session for a break (keeps daily count) */
  resetSession(): void {
    const oldSession = {
      sessionProfileCount: this.sessionProfileCount,
      consecutiveErrors: this.consecutiveErrors,
    };
    this.sessionProfileCount = 0;
    this.sessionStartTime = new Date();
    this.consecutiveErrors = 0;

    this.logger.log(`[SESSION] Session reset → ${JSON.stringify({
      previousSession: oldSession,
      profilesViewedToday: this.profilesViewedToday,
      dailyLimit: this.dailyLimit,
      newSessionStartTime: this.sessionStartTime.toISOString(),
    })}`);
  }

  /** Get current stats */
  getStats() {
    const elapsed = this.sessionStartTime
      ? Math.round((Date.now() - this.sessionStartTime.getTime()) / 1000)
      : 0;

    return {
      profilesViewedToday: this.profilesViewedToday,
      dailyLimit: this.dailyLimit,
      sessionProfileCount: this.sessionProfileCount,
      sessionMaxProfiles: this.sessionMaxProfiles,
      sessionElapsedSeconds: elapsed,
      sessionDurationMinutes: this.sessionDurationMinutes,
      consecutiveErrors: this.consecutiveErrors,
    };
  }
}
