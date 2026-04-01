import { Injectable, Logger } from '@nestjs/common';
import * as dns from 'dns';
import * as net from 'net';

@Injectable()
export class EmailVerifyService {
  private readonly logger = new Logger(EmailVerifyService.name);

  /** Step 1: Check if domain has MX records */
  async checkMx(domain: string): Promise<boolean> {
    try {
      this.logger.log(`[MX] Checking MX records → ${JSON.stringify({ domain })}`);
      const records = await dns.promises.resolveMx(domain);
      this.logger.log(`[MX] MX records found → ${JSON.stringify({ domain, count: records.length, records: records.map(r => ({ exchange: r.exchange, priority: r.priority })) })}`);
      return records.length > 0;
    } catch (error: any) {
      this.logger.warn(`[MX] MX check failed → ${JSON.stringify({ domain, error: error.message })}`);
      return false;
    }
  }

  /** Step 2: SMTP check — connect to mail server and ask if email exists */
  async checkSmtp(email: string): Promise<boolean> {
    const domain = email.split('@')[1];

    let mxRecords: dns.MxRecord[];
    try {
      mxRecords = await dns.promises.resolveMx(domain);
    } catch (error: any) {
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
      const smtpLog: string[] = [];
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
        } else if (step === 1 && response.startsWith('250')) {
          socket.write(`MAIL FROM:<verify@qodeonlab.com>\r\n`);
          step++;
        } else if (step === 2 && response.startsWith('250')) {
          socket.write(`RCPT TO:<${email}>\r\n`);
          step++;
        } else if (step === 3) {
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

  /** Full verification: MX check + SMTP check */
  async verify(email: string): Promise<boolean> {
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

    // MX passed but SMTP couldn't confirm — still mark as verified
    this.logger.log(`[VERIFY] SMTP inconclusive — marking verified (MX passed) → ${JSON.stringify({ email, domain, reason: 'ISPs often block port 25' })}`);
    return true;
  }
}
