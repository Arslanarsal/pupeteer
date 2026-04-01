const API_BASE = "http://localhost:3000";

export interface Lead {
  id: number;
  name: string;
  title: string | null;
  company: string | null;
  location: string | null;
  about: string | null;
  linkedinUrl: string;
  email: string | null;
  emailVerified: boolean;
  phone: string | null;
  companyWebsite: string | null;
  industry: string | null;
  profilePhotoUrl: string | null;
  connectionCount: string | null;
  followerCount: string | null;
  experience: any[] | null;
  education: any[] | null;
  skills: string[];
  websiteUrl: string | null;
  companySize: string | null;
  icpTag: string | null;
  leadScore: number | null;
  scrapedAt: string;
}

export interface Stats {
  total: number;
  withEmail: number;
  verified: number;
  session: {
    profilesViewedToday: number;
    dailyLimit: number;
    sessionProfileCount: number;
    sessionMaxProfiles: number;
    sessionElapsedSeconds: number;
    sessionDurationMinutes: number;
    consecutiveErrors: number;
  };
}

export interface ScrapeStatus {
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
}

export async function fetchLeads(): Promise<Lead[]> {
  const res = await fetch(`${API_BASE}/leads`, { cache: "no-store" });
  return res.json();
}

export async function fetchStats(): Promise<Stats> {
  const res = await fetch(`${API_BASE}/stats`, { cache: "no-store" });
  return res.json();
}

export async function fetchStatus(): Promise<ScrapeStatus> {
  const res = await fetch(`${API_BASE}/status`, { cache: "no-store" });
  return res.json();
}

export async function startScrape(query: string, location: string) {
  const res = await fetch(
    `${API_BASE}/scrape?query=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}`
  );
  return res.json();
}

export async function startIcpScrape(icp: string) {
  const res = await fetch(`${API_BASE}/scrape-icp?icp=${encodeURIComponent(icp)}`);
  return res.json();
}

export async function stopScrape() {
  const res = await fetch(`${API_BASE}/stop`, { method: "POST" });
  return res.json();
}
