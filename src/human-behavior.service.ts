import { Injectable, Logger } from '@nestjs/common';
import { Page } from 'playwright';

@Injectable()
export class HumanBehaviorService {
  private readonly logger = new Logger(HumanBehaviorService.name);

  /**
   * Gaussian random number using Box-Muller transform.
   * Returns a value centered around `mean` with standard deviation `stdDev`.
   */
  gaussian(mean: number, stdDev: number): number {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return mean + z * stdDev;
  }

  /**
   * Random delay between profile visits: ~4 to ~6.5 minutes, gaussian distributed.
   * Center: 5 minutes (300,000ms), stdDev: 40s
   * Clamped to [240,000ms (4min), 390,000ms (6.5min)]
   */
  getProfileDelay(): number {
    const delay = this.gaussian(300_000, 40_000);
    const clamped = Math.max(240_000, Math.min(390_000, delay));
    this.logger.log(`[DELAY] Profile delay generated → ${JSON.stringify({
      rawDelayMs: Math.round(delay),
      clampedDelayMs: Math.round(clamped),
      delaySeconds: (clamped / 1000).toFixed(1),
      delayMinutes: (clamped / 60000).toFixed(1),
      range: '4.0 - 6.5 min',
    })}`);
    return Math.round(clamped);
  }

  /**
   * Random page navigation delay: 3-8 seconds (gaussian)
   */
  getSmallDelay(): number {
    const delay = this.gaussian(5000, 1500);
    const clamped = Math.round(Math.max(2000, Math.min(10000, delay)));
    this.logger.debug(`[DELAY] Small delay → ${JSON.stringify({ delayMs: clamped, delaySeconds: (clamped / 1000).toFixed(1) })}`);
    return clamped;
  }

  /**
   * Full page scroll that triggers LinkedIn's lazy-loading.
   * Scrolls in rounds until page height stops growing, then scrolls back up.
   * This ensures Experience, Education, Skills sections all load.
   */
  async fullPageScroll(page: Page): Promise<void> {
    this.logger.log('[SCROLL] ========== Full page scroll started (lazy-load trigger) ==========');

    // Wait for initial JS render
    await page.waitForTimeout(3000);

    // LinkedIn uses a main scrollable container — detect the real scrollable element
    // document.body.scrollHeight may stay at viewport size (543px) while the actual
    // content is inside a scrollable div. We scroll BOTH window and the container.
    const getScrollInfo = () => page.evaluate(() => {
      // Try multiple scroll height sources
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight,
      );
      const scrollY = window.scrollY || window.pageYOffset;
      const viewportHeight = window.innerHeight;
      // Also check for LinkedIn's main content container
      const mainEl = document.querySelector('main') || document.querySelector('.scaffold-layout__main');
      const mainHeight = mainEl ? mainEl.scrollHeight : 0;
      // Check for LinkedIn's scrollable detail container (profile pages)
      const detailEl = document.querySelector('.scaffold-layout__detail') ||
        document.querySelector('.scaffold-layout__content') ||
        document.querySelector('[class*="scaffold-layout"]');
      const detailHeight = detailEl ? detailEl.scrollHeight : 0;
      return { docHeight, mainHeight, detailHeight, scrollY, viewportHeight, maxScroll: Math.max(docHeight, mainHeight, detailHeight) };
    });

    let previousInfo = await getScrollInfo();
    let previousTextLength = 0;

    // Log initial visible data
    const initialText = await page.evaluate(() => document.body.innerText);
    previousTextLength = initialText.length;
    const initialSections = this.detectSections(initialText);
    this.logger.log(`[SCROLL] Initial state → ${JSON.stringify({
      docHeight: previousInfo.docHeight,
      mainHeight: previousInfo.mainHeight,
      maxScroll: previousInfo.maxScroll,
      viewportHeight: previousInfo.viewportHeight,
      textLength: initialText.length,
      sectionsLoaded: initialSections,
    })}`);

    for (let round = 1; round <= 5; round++) {
      const scrollInfo = await getScrollInfo();
      const maxScroll = scrollInfo.maxScroll;

      // Scroll in 3 steps: 30%, 60%, 100%
      const steps = [0.3, 0.6, 1.0];
      for (const pct of steps) {
        const scrollTo = Math.round(maxScroll * pct);

        // Scroll in small human-like increments to this target
        let pos = await page.evaluate(() => window.scrollY || window.pageYOffset);
        while (pos < scrollTo) {
          const increment = Math.round(this.gaussian(400, 120));
          pos = Math.min(scrollTo, pos + Math.max(200, Math.min(700, increment)));
          // Scroll BOTH window AND LinkedIn's inner containers
          await page.evaluate((y) => {
            window.scrollTo({ top: y, behavior: 'smooth' });
            // Also scroll LinkedIn's inner scrollable containers
            const containers = [
              document.querySelector('main'),
              document.querySelector('.scaffold-layout__main'),
              document.querySelector('.scaffold-layout__detail'),
              document.querySelector('.scaffold-layout__content'),
            ];
            for (const el of containers) {
              if (el && el.scrollHeight > el.clientHeight) {
                el.scrollTo({ top: y, behavior: 'smooth' });
              }
            }
          }, pos);
          const pause = Math.round(this.gaussian(1200, 400));
          await page.waitForTimeout(Math.max(500, Math.min(2500, pause)));
        }

        // Wait for content to load after reaching this scroll position
        const waitMs = Math.round(this.gaussian(2500, 700));
        await page.waitForTimeout(Math.max(1500, Math.min(4000, waitMs)));

        // Log what data appeared at this scroll position
        const stepText = await page.evaluate(() => document.body.innerText);
        const stepInfo = await getScrollInfo();
        const stepSections = this.detectSections(stepText);
        this.logger.log(`[SCROLL] Round ${round} at ${Math.round(pct * 100)}% → ${JSON.stringify({
          scrollPosition: pos,
          docHeight: stepInfo.docHeight,
          mainHeight: stepInfo.mainHeight,
          textLength: stepText.length,
          newSections: stepSections,
        })}`);
      }

      // Check if more content loaded (height grew OR text grew)
      const newInfo = await getScrollInfo();
      const newText = await page.evaluate(() => document.body.innerText);
      const newSections = this.detectSections(newText);
      const heightGrew = newInfo.maxScroll > previousInfo.maxScroll;
      const textGrew = newText.length > previousTextLength + 100; // at least 100 chars more

      // Log what new data came in this round
      this.logger.log(`[SCROLL] Round ${round} complete → ${JSON.stringify({
        previousMaxScroll: previousInfo.maxScroll,
        newMaxScroll: newInfo.maxScroll,
        heightGrew,
        textGrew,
        previousTextLength,
        newTextLength: newText.length,
        allSectionsLoaded: newSections,
      })}`);

      // Log preview of new data that appeared
      const dataPreview = this.extractDataPreview(newText);
      this.logger.log(`[SCROLL] Data visible after round ${round} → ${JSON.stringify(dataPreview)}`);

      if (!heightGrew && !textGrew) {
        this.logger.log(`[SCROLL] No new content loaded — all content loaded`);
        break;
      }
      previousInfo = newInfo;
      previousTextLength = newText.length;

      // 20% chance of a small scroll-back (human reads something again)
      if (Math.random() < 0.2) {
        const backTo = Math.round(newInfo.maxScroll * 0.7);
        await page.evaluate((y) => {
          window.scrollTo({ top: y, behavior: 'smooth' });
          const containers = [
            document.querySelector('main'),
            document.querySelector('.scaffold-layout__main'),
            document.querySelector('.scaffold-layout__detail'),
          ];
          for (const el of containers) {
            if (el && el.scrollHeight > el.clientHeight) {
              el.scrollTo({ top: y, behavior: 'smooth' });
            }
          }
        }, backTo);
        await page.waitForTimeout(Math.round(this.gaussian(2000, 500)));
      }
    }

    // Final data snapshot
    const finalText = await page.evaluate(() => document.body.innerText);
    const finalPreview = this.extractDataPreview(finalText);
    const finalInfo = await getScrollInfo();
    this.logger.log(`[SCROLL] ===== FINAL DATA SNAPSHOT → ${JSON.stringify({
      finalDocHeight: finalInfo.docHeight,
      finalMainHeight: finalInfo.mainHeight,
      totalTextLength: finalText.length,
      ...finalPreview,
    })} =====`);

    // Scroll back up — but NOT all the way to top, stop around 15-25% from top (human-like)
    const scrollBackTarget = Math.round(finalInfo.maxScroll * (0.1 + Math.random() * 0.15)); // stop at 10-25% from top
    const currentPos = await page.evaluate(() => window.scrollY || window.pageYOffset);
    const scrollBackSteps = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i <= scrollBackSteps; i++) {
      const ratio = i / scrollBackSteps;
      const scrollTo = Math.round(currentPos - (currentPos - scrollBackTarget) * ratio);
      await page.evaluate((y) => {
        window.scrollTo({ top: y, behavior: 'smooth' });
        const containers = [
          document.querySelector('main'),
          document.querySelector('.scaffold-layout__main'),
          document.querySelector('.scaffold-layout__detail'),
          document.querySelector('.scaffold-layout__content'),
        ];
        for (const el of containers) {
          if (el && el.scrollHeight > el.clientHeight) {
            el.scrollTo({ top: y, behavior: 'smooth' });
          }
        }
      }, scrollTo);
      await page.waitForTimeout(Math.round(this.gaussian(800, 300)));
    }

    this.logger.log(`[SCROLL] Scrolled back to ~${scrollBackTarget}px (not all the way to top)`);
    this.logger.log('[SCROLL] ========== Full page scroll finished ==========');
  }

  /**
   * Detect which LinkedIn profile sections are present in the text.
   */
  private detectSections(text: string): string[] {
    const sections = ['About', 'Experience', 'Education', 'Skills', 'Activity',
      'Featured', 'Licenses', 'Certifications', 'Volunteering', 'Honors',
      'Publications', 'Courses', 'Recommendations', 'Interests', 'People also viewed'];
    return sections.filter(s => text.includes(s));
  }

  /**
   * Extract a preview of key data from the page text for logging.
   */
  private extractDataPreview(text: string): Record<string, any> {
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const preview: Record<string, any> = {};

    // Sections found
    preview.sections = this.detectSections(text);

    // Email if visible
    const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
    if (emailMatch) {
      const email = emailMatch.find(e =>
        !e.includes('linkedin.com') && !e.includes('example.com') && !e.includes('sentry') && !e.includes('licdn.com'),
      );
      if (email) preview.emailFound = email;
    }

    // Connections & followers
    const connMatch = text.match(/(\d[\d,]*\+?)\s*connections/i);
    const followMatch = text.match(/([\d,]+K?)\s*followers/i);
    if (connMatch) preview.connections = connMatch[1];
    if (followMatch) preview.followers = followMatch[1];

    // Website URLs (non-LinkedIn)
    const urlMatch = text.match(/https?:\/\/(?!.*linkedin\.com)[^\s,)'"]+/);
    if (urlMatch) preview.websiteFound = urlMatch[0];

    // Experience count (how many date patterns found)
    const dateMatches = text.match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}\s*[-–]/g);
    if (dateMatches) preview.experienceDatesFound = dateMatches.length;

    // First few lines after key sections (preview of what loaded)
    for (const section of ['About', 'Experience', 'Education', 'Skills']) {
      const idx = lines.findIndex(l => l === section);
      if (idx >= 0 && idx + 1 < lines.length) {
        // Get first 2 lines after section header as preview
        const previewLines = lines.slice(idx + 1, idx + 3).map(l => l.substring(0, 80));
        preview[`${section.toLowerCase()}Preview`] = previewLines;
      }
    }

    return preview;
  }

  /**
   * Simulate human-like scrolling on a page.
   * Scrolls in small increments with pauses, occasional scroll-back.
   */
  async humanScroll(page: Page, scrollPercent: number = 0.7): Promise<void> {
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    const viewportHeight = await page.evaluate(() => window.innerHeight);
    const targetScroll = totalHeight * scrollPercent;
    let currentScroll = 0;
    let scrollSteps = 0;
    let scrollBacks = 0;
    let readingPauses = 0;

    this.logger.log(`[SCROLL] Starting human scroll → ${JSON.stringify({
      totalHeight,
      viewportHeight,
      scrollPercent,
      targetScrollPx: Math.round(targetScroll),
    })}`);

    while (currentScroll < targetScroll) {
      const increment = Math.round(this.gaussian(400, 100));
      const clampedIncrement = Math.max(150, Math.min(700, increment));
      currentScroll += clampedIncrement;
      scrollSteps++;

      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), currentScroll);

      const pause = Math.round(this.gaussian(1500, 400));
      await page.waitForTimeout(Math.max(600, Math.min(3000, pause)));

      // 20% chance to scroll back slightly
      if (Math.random() < 0.2) {
        const backAmount = Math.round(this.gaussian(150, 50));
        currentScroll = Math.max(0, currentScroll - backAmount);
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), currentScroll);
        await page.waitForTimeout(Math.round(this.gaussian(2000, 500)));
        scrollBacks++;
      }

      // 10% chance of a longer "reading" pause
      if (Math.random() < 0.1) {
        const readPause = Math.round(this.gaussian(5000, 1500));
        await page.waitForTimeout(Math.max(2500, Math.min(9000, readPause)));
        readingPauses++;
      }
    }

    this.logger.log(`[SCROLL] Scroll complete → ${JSON.stringify({
      scrollSteps,
      scrollBacks,
      readingPauses,
      finalScrollPx: Math.round(currentScroll),
      targetScrollPx: Math.round(targetScroll),
    })}`);
  }

  /**
   * Simulate mouse movement to random positions on the page.
   * Uses stepped movements (not instant teleport).
   */
  async humanMouseMove(page: Page): Promise<void> {
    try {
      const viewport = await page.evaluate(() => ({
        w: window.innerWidth,
        h: window.innerHeight,
      }));

      const moves = 2 + Math.floor(Math.random() * 3); // 2-4 moves
      const moveLog: Array<{ x: number; y: number; steps: number }> = [];

      for (let i = 0; i < moves; i++) {
        const targetX = Math.round(this.gaussian(viewport.w / 2, viewport.w / 4));
        const targetY = Math.round(this.gaussian(viewport.h / 2, viewport.h / 4));
        const x = Math.max(10, Math.min(viewport.w - 10, targetX));
        const y = Math.max(10, Math.min(viewport.h - 10, targetY));
        const steps = Math.floor(Math.random() * 15) + 5;

        await page.mouse.move(x, y, { steps });
        await page.waitForTimeout(Math.round(this.gaussian(800, 300)));
        moveLog.push({ x, y, steps });
      }

      this.logger.log(`[MOUSE] Mouse movements complete → ${JSON.stringify({
        viewport,
        totalMoves: moves,
        positions: moveLog,
      })}`);
    } catch (error: any) {
      this.logger.warn(`[MOUSE] Mouse move failed (non-critical) → ${JSON.stringify({ error: error.message })}`);
    }
  }

  /**
   * Simulate reading/dwell time on a profile page.
   * Varies based on content length.
   */
  async humanDwell(page: Page): Promise<void> {
    let dwellMs = this.gaussian(10000, 3000);
    let hasAbout = false;

    try {
      hasAbout = await page.evaluate(() => document.body.innerText.includes('About'));
    } catch {
      // ignore
    }

    if (hasAbout) {
      dwellMs += this.gaussian(4000, 1000);
    }

    dwellMs = Math.max(4000, Math.min(25000, dwellMs));

    this.logger.log(`[DWELL] Simulating reading time → ${JSON.stringify({
      dwellMs: Math.round(dwellMs),
      dwellSeconds: (dwellMs / 1000).toFixed(1),
      hasAboutSection: hasAbout,
    })}`);

    await page.waitForTimeout(Math.round(dwellMs));
  }

  /**
   * Simulate warm-up browsing: feed, profile, notifications.
   */
  async warmUp(page: Page): Promise<void> {
    this.logger.log('[WARMUP] ========== WARM-UP PHASE STARTED ==========');
    this.logger.log(`[WARMUP] Plan: Feed → Own Profile → Notifications → Messaging → Idle`);

    // 1. Browse feed
    this.logger.log('[WARMUP] Step 1/5: Browsing LinkedIn feed...');
    await page.waitForTimeout(this.getSmallDelay());
    await this.humanScroll(page, 0.4);
    const feedDwell = Math.round(this.gaussian(25000, 8000));
    this.logger.log(`[WARMUP] Feed dwell → ${JSON.stringify({ dwellMs: feedDwell, dwellSeconds: (feedDwell / 1000).toFixed(1) })}`);
    await page.waitForTimeout(feedDwell);

    // 2. Visit own profile
    this.logger.log('[WARMUP] Step 2/5: Visiting own profile...');
    try {
      const meLink = await page.$('a[href*="/in/"]');
      if (meLink) {
        const href = await meLink.getAttribute('href');
        this.logger.log(`[WARMUP] Found profile link → ${JSON.stringify({ href })}`);
        await meLink.click();
        await page.waitForTimeout(this.getSmallDelay());
        await this.humanScroll(page, 0.3);
        const profileDwell = Math.round(this.gaussian(20000, 5000));
        this.logger.log(`[WARMUP] Own profile dwell → ${JSON.stringify({ dwellMs: profileDwell, dwellSeconds: (profileDwell / 1000).toFixed(1) })}`);
        await page.waitForTimeout(profileDwell);
      } else {
        this.logger.warn('[WARMUP] Could not find profile link — skipping');
      }
    } catch (error: any) {
      this.logger.warn(`[WARMUP] Own profile visit failed → ${JSON.stringify({ error: error.message })}`);
    }

    // 3. Visit notifications
    this.logger.log('[WARMUP] Step 3/5: Checking notifications...');
    try {
      await page.goto('https://www.linkedin.com/notifications/', {
        waitUntil: 'domcontentloaded',
        timeout: 20000,
      });
      const notifUrl = page.url();
      this.logger.log(`[WARMUP] Notifications page loaded → ${JSON.stringify({ url: notifUrl })}`);
      const notifDwell = Math.round(this.gaussian(15000, 5000));
      await page.waitForTimeout(notifDwell);
      await this.humanScroll(page, 0.2);
      this.logger.log(`[WARMUP] Notifications dwell → ${JSON.stringify({ dwellMs: notifDwell })}`);
    } catch (error: any) {
      this.logger.warn(`[WARMUP] Notifications failed → ${JSON.stringify({ error: error.message })}`);
    }

    // 4. Visit messaging
    this.logger.log('[WARMUP] Step 4/5: Checking messages...');
    try {
      await page.goto('https://www.linkedin.com/messaging/', {
        waitUntil: 'domcontentloaded',
        timeout: 20000,
      });
      const msgUrl = page.url();
      this.logger.log(`[WARMUP] Messaging page loaded → ${JSON.stringify({ url: msgUrl })}`);
      const msgDwell = Math.round(this.gaussian(15000, 5000));
      await page.waitForTimeout(msgDwell);
      this.logger.log(`[WARMUP] Messaging dwell → ${JSON.stringify({ dwellMs: msgDwell })}`);
    } catch (error: any) {
      this.logger.warn(`[WARMUP] Messaging failed → ${JSON.stringify({ error: error.message })}`);
    }

    // 5. Random idle pause
    const idlePause = Math.max(20000, Math.min(80000, Math.round(this.gaussian(45000, 15000))));
    this.logger.log(`[WARMUP] Step 5/5: Idle pause → ${JSON.stringify({
      idlePauseMs: idlePause,
      idlePauseSeconds: (idlePause / 1000).toFixed(1),
    })}`);
    await page.waitForTimeout(idlePause);

    this.logger.log('[WARMUP] ========== WARM-UP PHASE COMPLETE ==========');
  }
}
