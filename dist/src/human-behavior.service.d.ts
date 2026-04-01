import { Page } from 'playwright';
export declare class HumanBehaviorService {
    private readonly logger;
    gaussian(mean: number, stdDev: number): number;
    getProfileDelay(): number;
    getSmallDelay(): number;
    fullPageScroll(page: Page): Promise<void>;
    private detectSections;
    private extractDataPreview;
    humanScroll(page: Page, scrollPercent?: number): Promise<void>;
    humanMouseMove(page: Page): Promise<void>;
    humanDwell(page: Page): Promise<void>;
    warmUp(page: Page): Promise<void>;
}
