"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var SessionManagerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionManagerService = void 0;
const common_1 = require("@nestjs/common");
let SessionManagerService = SessionManagerService_1 = class SessionManagerService {
    logger = new common_1.Logger(SessionManagerService_1.name);
    profilesViewedToday = 0;
    sessionProfileCount = 0;
    sessionStartTime = null;
    consecutiveErrors = 0;
    followsThisSession = 0;
    maxFollowsPerSession = 3;
    todayDate = '';
    get dailyLimit() {
        return parseInt(process.env.DAILY_PROFILE_LIMIT || '80', 10);
    }
    get sessionMaxProfiles() {
        return parseInt(process.env.SESSION_MAX_PROFILES || '25', 10);
    }
    get sessionDurationMinutes() {
        return parseInt(process.env.SESSION_DURATION_MINUTES || '30', 10);
    }
    startSession() {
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
    canViewProfile() {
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
        if (this.profilesViewedToday >= this.dailyLimit) {
            const result = { allowed: false, reason: `Daily limit reached (${this.dailyLimit} profiles). Try again tomorrow.` };
            this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
            return result;
        }
        if (this.sessionProfileCount >= this.sessionMaxProfiles) {
            const result = { allowed: false, reason: `Session limit reached (${this.sessionMaxProfiles} profiles). Taking a break...` };
            this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
            return result;
        }
        if (this.sessionStartTime) {
            const elapsedMs = Date.now() - this.sessionStartTime.getTime();
            const maxMs = this.sessionDurationMinutes * 60 * 1000;
            if (elapsedMs > maxMs) {
                const result = { allowed: false, reason: `Session duration exceeded (${this.sessionDurationMinutes} min). Taking a break...` };
                this.logger.warn(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
                return result;
            }
        }
        if (this.consecutiveErrors >= 5) {
            const result = { allowed: false, reason: 'Too many consecutive errors. Stopping to protect account.' };
            this.logger.error(`[SESSION] canViewProfile → DENIED → ${JSON.stringify({ ...state, ...result })}`);
            return result;
        }
        this.logger.debug(`[SESSION] canViewProfile → ALLOWED → ${JSON.stringify(state)}`);
        return { allowed: true };
    }
    recordSuccess() {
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
    canFollow() {
        const allowed = this.followsThisSession < this.maxFollowsPerSession;
        this.logger.debug(`[SESSION] canFollow → ${JSON.stringify({
            allowed,
            followsThisSession: this.followsThisSession,
            maxFollowsPerSession: this.maxFollowsPerSession,
        })}`);
        return allowed;
    }
    recordFollow() {
        this.followsThisSession++;
        this.logger.log(`[SESSION] Follow recorded → ${JSON.stringify({
            followsThisSession: this.followsThisSession,
            maxFollowsPerSession: this.maxFollowsPerSession,
        })}`);
    }
    recordError() {
        this.consecutiveErrors++;
        this.logger.warn(`[SESSION] Error recorded → ${JSON.stringify({
            consecutiveErrors: this.consecutiveErrors,
            maxBeforeStop: 5,
            profilesViewedToday: this.profilesViewedToday,
        })}`);
    }
    getBackoffDelay() {
        const delays = [60_000, 300_000, 900_000, 1_800_000];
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
    resetSession() {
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
};
exports.SessionManagerService = SessionManagerService;
exports.SessionManagerService = SessionManagerService = SessionManagerService_1 = __decorate([
    (0, common_1.Injectable)()
], SessionManagerService);
//# sourceMappingURL=session-manager.service.js.map