# Qodeon Leads — LinkedIn Scraper for Lead Generation

## Owner
- **Name:** Arslan (Dev Arslan)
- **Company:** Qodeon Lab — backend development company
- **Location:** Lahore, Pakistan
- **Stack:** NestJS, Node.js, TypeScript, PostgreSQL, Prisma, AI/LLM integration
- **Target:** USA digital agencies (white-label backend dev partnerships)

## Project Purpose
A custom LinkedIn scraper that finds agency founders/CEOs in the USA, extracts their profile data, verifies emails, and saves to PostgreSQL — viewable in pgAdmin.

## Tech Stack
- **Framework:** NestJS 11
- **ORM:** Prisma 7 (with `@prisma/adapter-pg`)
- **Database:** PostgreSQL 17 (database: `qodeon_leads`, user: `postgres`, password: `Password`)
- **Browser Automation:** Playwright (Chromium)
- **Email Verification:** MX check (dns) + SMTP check (net)

## How It Works
1. Launches Chrome using a **copied Profile 15** (`devarslan09@gmail.com`) from `/home/arslan/.config/chrome-scraper`
2. Opens LinkedIn search with query + USA geo filter
3. Extracts profile links from search results page
4. Visits each profile with **2.5-3.5 minute random delay** between profiles
5. Extracts: name, title, company, location, about, email from page text (using `innerText` — LinkedIn uses Shadow DOM so CSS selectors don't work)
6. Verifies email via MX + SMTP check
7. Saves to `leads` table in PostgreSQL
8. Skips duplicates (by URL, obfuscated URL, and name)
9. Max 5 search pages per query

## Key Technical Decisions

### Shadow DOM Issue
LinkedIn renders profile pages using Shadow DOM. Regular `document.querySelector('h1')` returns null even when the name is visible on screen. **Solution:** Extract name from `document.title` ("Name | LinkedIn") and parse `document.body.innerText` for title, location, about, company.

### Duplicate Prevention
LinkedIn search results contain both real URLs (`/in/john-doe-123`) and obfuscated URLs (`/in/ACoAABpc...`). Both point to the same person. **Solution:** Skip all `/in/ACo...` URLs + check by name before saving.

### Contact Info Overlay Removed
Originally visited `/overlay/contact-info/` per profile to find emails. This **doubled the API calls per profile** and contributed to account restriction. **Removed.** Now extracts emails from profile page text only using regex.

### Chrome Profile Setup
Can't use the main Chrome data directory (`~/.config/google-chrome`) because it's locked when Chrome is open. **Solution:** Copy Profile 15 to a separate directory (`~/.config/chrome-scraper`) so both can run simultaneously.

### Browser Opens Maximized
LinkedIn CAPTCHA/verification needs full screen to be solvable. Browser launches with `--start-maximized` and `viewport: null`.

### Login Wait
User gets **2 minutes** to manually log in and complete any CAPTCHA before scraping starts.

## API Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/scrape?query=Founder+digital+agency` | GET | Start scraping (runs in background) |
| `/leads` | GET | View all scraped leads as JSON |
| `/stats` | GET | Total leads, with email count, verified count |
| `/stop` | POST | Close the browser |

## Search Queries for Agency Leads (USA)
```
Founder+digital+agency
CEO+web+development+agency
Founder+marketing+agency
CTO+creative+agency
Managing+Director+software+agency
Founder+design+agency
Founder+ecommerce+agency
Founder+SaaS+startup
```

## Database Schema
```sql
Table: leads
- id (serial, PK)
- name (text)
- title (text, nullable)
- company (text, nullable)
- location (text, nullable)
- about (text, nullable)
- linkedin_url (text, unique)
- email (text, nullable)
- email_verified (boolean, default false)
- company_website (text, nullable)
- industry (text, nullable)
- scraped_at (timestamp, default now)
```

## Running the Project
```bash
cd ~/Desktop/qodeon-leads

# Start the server
npm run start

# Or with watch mode (auto-restart on file changes — but can crash the browser)
npm run start:dev

# Trigger scraping
curl http://localhost:3000/scrape?query=Founder+digital+agency

# Check progress
curl http://localhost:3000/stats
curl http://localhost:3000/leads
```

## Important Notes
- **Close Chrome Profile 15 window** before running (or the copied profile handles this)
- LinkedIn **restricts accounts** that make too many requests. Keep delay at 3 minutes minimum.
- The scraper opens a **visible Chrome window** — don't close it while scraping
- Email verification marks as verified if MX check passes (SMTP often blocked by ISPs on port 25)
- Security/CAPTCHA pages are auto-detected and skipped (won't save junk data)
- Profile data extraction works by parsing `document.body.innerText` and `document.title` because LinkedIn uses Shadow DOM

## Files
```
src/
├── main.ts              — NestJS bootstrap, port 3000
├── app.module.ts        — Module with all providers
├── app.controller.ts    — HTTP endpoints (/scrape, /leads, /stats, /stop)
├── scraper.service.ts   — Main scraper logic (Playwright + text parsing)
├── prisma.service.ts    — Prisma client with pg adapter
├── email-verify.service.ts — MX + SMTP email verification
prisma/
├── schema.prisma        — Lead model
├── prisma.config.ts     — DB connection config
.env                     — DATABASE_URL, LINKEDIN_EMAIL
```

## Known Issues & Future Improvements
- Company extraction sometimes includes leading `|` characters from titles like "Founder | Company Name"
- Email extraction relies on emails being visible on the profile page (many profiles don't show email publicly)
- Could add: Apollo.io/Hunter.io API for email finding, AI scoring with Claude API, cold email outreach
- Account got restricted once due to too many API calls — always use 3+ minute delays
