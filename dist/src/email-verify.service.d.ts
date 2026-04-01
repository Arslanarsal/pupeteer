export declare class EmailVerifyService {
    private readonly logger;
    checkMx(domain: string): Promise<boolean>;
    checkSmtp(email: string): Promise<boolean>;
    verify(email: string): Promise<boolean>;
}
