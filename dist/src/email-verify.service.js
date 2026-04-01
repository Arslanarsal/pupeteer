"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var EmailVerifyService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailVerifyService = void 0;
const common_1 = require("@nestjs/common");
const dns = __importStar(require("dns"));
const net = __importStar(require("net"));
let EmailVerifyService = EmailVerifyService_1 = class EmailVerifyService {
    logger = new common_1.Logger(EmailVerifyService_1.name);
    async checkMx(domain) {
        try {
            this.logger.log(`[MX] Checking MX records → ${JSON.stringify({ domain })}`);
            const records = await dns.promises.resolveMx(domain);
            this.logger.log(`[MX] MX records found → ${JSON.stringify({ domain, count: records.length, records: records.map(r => ({ exchange: r.exchange, priority: r.priority })) })}`);
            return records.length > 0;
        }
        catch (error) {
            this.logger.warn(`[MX] MX check failed → ${JSON.stringify({ domain, error: error.message })}`);
            return false;
        }
    }
    async checkSmtp(email) {
        const domain = email.split('@')[1];
        let mxRecords;
        try {
            mxRecords = await dns.promises.resolveMx(domain);
        }
        catch (error) {
            this.logger.warn(`[SMTP] Failed to resolve MX → ${JSON.stringify({ domain, error: error.message })}`);
            return false;
        }
        if (!mxRecords.length) {
            this.logger.warn(`[SMTP] No MX records → ${JSON.stringify({ domain })}`);
            return false;
        }
        mxRecords.sort((a, b) => a.priority - b.priority);
        const mxHost = mxRecords[0].exchange;
        this.logger.log(`[SMTP] Connecting to mail server → ${JSON.stringify({ email, mxHost, port: 25 })}`);
        return new Promise((resolve) => {
            const socket = new net.Socket();
            let step = 0;
            const smtpLog = [];
            const timeout = setTimeout(() => {
                this.logger.warn(`[SMTP] Timeout after 10s → ${JSON.stringify({ email, mxHost, step, smtpLog })}`);
                socket.destroy();
                resolve(false);
            }, 10000);
            socket.connect(25, mxHost, () => {
                smtpLog.push('connected');
            });
            socket.on('data', (data) => {
                const response = data.toString().trim();
                smtpLog.push(`step${step}: ${response.substring(0, 100)}`);
                if (step === 0 && response.startsWith('220')) {
                    socket.write(`HELO qodeonlab.com\r\n`);
                    step++;
                }
                else if (step === 1 && response.startsWith('250')) {
                    socket.write(`MAIL FROM:<verify@qodeonlab.com>\r\n`);
                    step++;
                }
                else if (step === 2 && response.startsWith('250')) {
                    socket.write(`RCPT TO:<${email}>\r\n`);
                    step++;
                }
                else if (step === 3) {
                    socket.write('QUIT\r\n');
                    clearTimeout(timeout);
                    const exists = response.startsWith('250');
                    this.logger.log(`[SMTP] Verification result → ${JSON.stringify({ email, mxHost, exists, responseCode: response.substring(0, 3), smtpLog })}`);
                    resolve(exists);
                    socket.destroy();
                }
            });
            socket.on('error', (err) => {
                clearTimeout(timeout);
                this.logger.warn(`[SMTP] Socket error → ${JSON.stringify({ email, mxHost, error: err.message, smtpLog })}`);
                resolve(false);
            });
        });
    }
    async verify(email) {
        this.logger.log(`[VERIFY] Starting email verification → ${JSON.stringify({ email })}`);
        if (!email || !email.includes('@')) {
            this.logger.warn(`[VERIFY] Invalid email format → ${JSON.stringify({ email })}`);
            return false;
        }
        const domain = email.split('@')[1];
        const hasMx = await this.checkMx(domain);
        if (!hasMx) {
            this.logger.warn(`[VERIFY] FAILED — no MX records → ${JSON.stringify({ email, domain })}`);
            return false;
        }
        this.logger.log(`[VERIFY] MX check PASSED → ${JSON.stringify({ email, domain })}`);
        const smtpValid = await this.checkSmtp(email);
        if (smtpValid) {
            this.logger.log(`[VERIFY] SMTP check PASSED — email confirmed → ${JSON.stringify({ email })}`);
            return true;
        }
        this.logger.log(`[VERIFY] SMTP inconclusive — marking verified (MX passed) → ${JSON.stringify({ email, domain, reason: 'ISPs often block port 25' })}`);
        return true;
    }
};
exports.EmailVerifyService = EmailVerifyService;
exports.EmailVerifyService = EmailVerifyService = EmailVerifyService_1 = __decorate([
    (0, common_1.Injectable)()
], EmailVerifyService);
//# sourceMappingURL=email-verify.service.js.map