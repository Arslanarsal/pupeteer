"use client";

import { useState } from "react";

const ICP_OPTIONS = [
  { key: "saas", name: "Mid-Market SaaS Companies", queries: 6, locations: "US, UK, Germany, Netherlands" },
  { key: "legal", name: "Legal & Healthcare Firms", queries: 6, locations: "US, UK, UAE" },
  { key: "ecommerce", name: "E-Commerce & DTC Brands", queries: 5, locations: "US, UK, UAE" },
  { key: "startup", name: "Funded Startups Building AI", queries: 6, locations: "US, UK, Germany, Netherlands" },
  { key: "all", name: "Run ALL ICPs", queries: 23, locations: "All target countries" },
];

const LOCATIONS = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Netherlands", "UAE", "Singapore",
  "Ireland", "Sweden", "Switzerland", "Italy", "Spain", "Europe", "Pakistan",
];

const JOB_TITLES = [
  // C-Suite
  { label: "CEO", category: "C-Suite" },
  { label: "CTO", category: "C-Suite" },
  { label: "COO", category: "C-Suite" },
  { label: "Chief Product Officer", category: "C-Suite" },
  { label: "Chief Digital Officer", category: "C-Suite" },
  { label: "Chief Innovation Officer", category: "C-Suite" },
  { label: "Chief Revenue Officer", category: "C-Suite" },
  { label: "Chief Marketing Officer", category: "C-Suite" },
  // Founders
  { label: "Founder", category: "Founders" },
  { label: "Co-Founder", category: "Founders" },
  { label: "Technical Co-Founder", category: "Founders" },
  { label: "Managing Partner", category: "Founders" },
  { label: "Owner", category: "Founders" },
  // VP Level
  { label: "VP of Engineering", category: "VP Level" },
  { label: "VP of Product", category: "VP Level" },
  { label: "VP of Technology", category: "VP Level" },
  { label: "VP of Marketing", category: "VP Level" },
  { label: "VP of Sales", category: "VP Level" },
  { label: "VP of Operations", category: "VP Level" },
  // Directors
  { label: "Director of Engineering", category: "Directors" },
  { label: "Director of Technology", category: "Directors" },
  { label: "Director of AI", category: "Directors" },
  { label: "Director of Data Science", category: "Directors" },
  { label: "Director of Product", category: "Directors" },
  { label: "Director of Marketing", category: "Directors" },
  { label: "Director of Operations", category: "Directors" },
  // Heads
  { label: "Head of Engineering", category: "Heads" },
  { label: "Head of AI", category: "Heads" },
  { label: "Head of Machine Learning", category: "Heads" },
  { label: "Head of Data", category: "Heads" },
  { label: "Head of Product", category: "Heads" },
  { label: "Head of Growth", category: "Heads" },
  { label: "Head of Digital", category: "Heads" },
];

const INDUSTRY_KEYWORDS = [
  // From playbook
  { label: "digital agency", category: "Agency" },
  { label: "web development agency", category: "Agency" },
  { label: "marketing agency", category: "Agency" },
  { label: "creative agency", category: "Agency" },
  { label: "design agency", category: "Agency" },
  { label: "software agency", category: "Agency" },
  { label: "IT consulting", category: "Agency" },
  // Industry verticals
  { label: "SaaS", category: "Industry" },
  { label: "FinTech", category: "Industry" },
  { label: "HealthTech", category: "Industry" },
  { label: "LegalTech", category: "Industry" },
  { label: "ecommerce", category: "Industry" },
  { label: "startup", category: "Industry" },
  { label: "AI startup", category: "Industry" },
  { label: "EdTech", category: "Industry" },
  { label: "PropTech", category: "Industry" },
  { label: "InsurTech", category: "Industry" },
  // Business types
  { label: "DTC brand", category: "Business" },
  { label: "law firm", category: "Business" },
  { label: "healthcare", category: "Business" },
  { label: "real estate", category: "Business" },
  { label: "retail", category: "Business" },
];

function Chip({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`px-3 py-1.5 rounded-full text-xs font-medium transition border ${
        selected
          ? "bg-teal-900/60 text-teal-300 border-teal-600"
          : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500"
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function ChipGroup({ title, items, selected, onToggle }: {
  title: string;
  items: { label: string; category: string }[];
  selected: Set<string>;
  onToggle: (label: string) => void;
}) {
  const categories = [...new Set(items.map((i) => i.category))];
  return (
    <div className="space-y-3">
      <h4 className="text-xs text-gray-500 font-medium uppercase tracking-wider">{title}</h4>
      {categories.map((cat) => (
        <div key={cat}>
          <p className="text-[10px] text-gray-600 mb-1.5">{cat}</p>
          <div className="flex flex-wrap gap-1.5">
            {items.filter((i) => i.category === cat).map((item) => (
              <Chip
                key={item.label}
                label={item.label}
                selected={selected.has(item.label)}
                onClick={() => onToggle(item.label)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ScrapePage() {
  const [mode, setMode] = useState<"icp" | "custom">("icp");
  const [selectedTitles, setSelectedTitles] = useState<Set<string>>(new Set());
  const [selectedKeywords, setSelectedKeywords] = useState<Set<string>>(new Set());
  const [selectedLocations, setSelectedLocations] = useState<Set<string>>(new Set(["United States"]));
  const [manualQuery, setManualQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const toggleSet = (set: Set<string>, value: string): Set<string> => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  const buildQuery = (): string => {
    const parts: string[] = [];
    if (selectedTitles.size > 0) parts.push([...selectedTitles].join(" OR "));
    if (selectedKeywords.size > 0) parts.push([...selectedKeywords].join(" "));
    if (manualQuery.trim()) parts.push(manualQuery.trim());
    return parts.join(" ");
  };

  const finalQuery = buildQuery();

  const startIcp = async (icp: string) => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`http://localhost:3000/scrape-icp?icp=${icp}`);
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setResult({ error: err.message });
    }
    setLoading(false);
  };

  const startCustom = async () => {
    if (!finalQuery.trim()) return;
    setLoading(true);
    setResult(null);

    const locations = selectedLocations.size > 0 ? [...selectedLocations] : ["United States"];

    // Start scrape for each selected location
    const results: any[] = [];
    for (const loc of locations) {
      try {
        const res = await fetch(
          `http://localhost:3000/scrape?query=${encodeURIComponent(finalQuery)}&location=${encodeURIComponent(loc)}`
        );
        const data = await res.json();
        results.push({ location: loc, ...data });
      } catch (err: any) {
        results.push({ location: loc, error: err.message });
      }
    }

    setResult(results.length === 1 ? results[0] : results);
    setLoading(false);
  };

  const stopScraping = async () => {
    try {
      const res = await fetch("http://localhost:3000/stop", { method: "POST" });
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setResult({ error: err.message });
    }
  };

  const clearAll = () => {
    setSelectedTitles(new Set());
    setSelectedKeywords(new Set());
    setManualQuery("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Start Scraping</h1>
        <button
          className="text-sm px-4 py-2 rounded-lg bg-red-900/50 text-red-400 border border-red-800 hover:bg-red-900 transition"
          onClick={stopScraping}
        >
          Stop Browser
        </button>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        <button
          className={`px-4 py-2 rounded-lg text-sm transition ${mode === "icp" ? "bg-teal-900/50 text-teal-400 border border-teal-700" : "bg-gray-800 text-gray-400 border border-gray-700"}`}
          onClick={() => setMode("icp")}
        >
          ICP Mode
        </button>
        <button
          className={`px-4 py-2 rounded-lg text-sm transition ${mode === "custom" ? "bg-teal-900/50 text-teal-400 border border-teal-700" : "bg-gray-800 text-gray-400 border border-gray-700"}`}
          onClick={() => setMode("custom")}
        >
          Custom Search
        </button>
      </div>

      {/* ICP Mode */}
      {mode === "icp" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ICP_OPTIONS.map((icp) => (
            <div key={icp.key} className="bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3">
              <div>
                <h3 className="font-semibold text-white">{icp.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{icp.queries} queries | {icp.locations}</p>
              </div>
              <button
                className="w-full py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition disabled:opacity-50"
                onClick={() => startIcp(icp.key)}
                disabled={loading}
              >
                {loading ? "Starting..." : `Start ${icp.key.toUpperCase()}`}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Custom Mode */}
      {mode === "custom" && (
        <div className="space-y-4">
          {/* Job Titles */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-5">
            <ChipGroup
              title="Job Titles"
              items={JOB_TITLES}
              selected={selectedTitles}
              onToggle={(t) => setSelectedTitles(toggleSet(selectedTitles, t))}
            />
          </div>

          {/* Industry / Keywords */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-5">
            <ChipGroup
              title="Industry / Keywords"
              items={INDUSTRY_KEYWORDS}
              selected={selectedKeywords}
              onToggle={(k) => setSelectedKeywords(toggleSet(selectedKeywords, k))}
            />
          </div>

          {/* Manual Query */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3">
            <h4 className="text-xs text-gray-500 font-medium uppercase tracking-wider">Additional Keywords</h4>
            <input
              type="text"
              placeholder="Type anything extra, e.g. Series A, remote, B2B..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-teal-500"
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
            />
          </div>

          {/* Locations (multi-select) */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-3">
            <h4 className="text-xs text-gray-500 font-medium uppercase tracking-wider">Locations</h4>
            <p className="text-[10px] text-gray-600">Select one or more. Each location runs as a separate scrape session.</p>
            <div className="flex flex-wrap gap-1.5">
              {LOCATIONS.map((loc) => (
                <Chip
                  key={loc}
                  label={loc}
                  selected={selectedLocations.has(loc)}
                  onClick={() => setSelectedLocations(toggleSet(selectedLocations, loc))}
                />
              ))}
            </div>
          </div>

          {/* Query Preview & Start */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs text-gray-500 font-medium uppercase tracking-wider">Generated Query</h4>
                <button
                  className="text-[10px] text-gray-500 hover:text-gray-300 transition"
                  onClick={clearAll}
                >
                  Clear All
                </button>
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 font-mono min-h-[40px]">
                {finalQuery || <span className="text-gray-600">Select titles, keywords, or type manually...</span>}
              </div>
              {selectedLocations.size > 0 && (
                <p className="text-[10px] text-gray-600 mt-1.5">
                  Locations: {[...selectedLocations].join(", ")}
                  {selectedLocations.size > 1 && ` (${selectedLocations.size} separate sessions)`}
                </p>
              )}
            </div>
            <button
              className="w-full py-2.5 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-500 transition disabled:opacity-50"
              onClick={startCustom}
              disabled={loading || !finalQuery.trim() || selectedLocations.size === 0}
            >
              {loading ? "Starting..." : `Start Scraping${selectedLocations.size > 1 ? ` (${selectedLocations.size} locations)` : ""}`}
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="bg-gray-900 rounded-lg border border-gray-800 p-4">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Response</h3>
          <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      {/* Info */}
      <div className="bg-gray-900/50 rounded-lg border border-gray-800/50 p-4 text-xs text-gray-500 space-y-1">
        <p>Scraping runs in the background. Go to <a href="/" className="text-teal-400 hover:underline">Dashboard</a> to see live progress.</p>
        <p>Session limits: 25 profiles/session, 80/day, 4-6.5 min between profiles.</p>
        <p>The browser window will open automatically. Don&apos;t close it while scraping.</p>
        <p>Multiple locations will queue scrapes sequentially — each respects session limits.</p>
      </div>
    </div>
  );
}
