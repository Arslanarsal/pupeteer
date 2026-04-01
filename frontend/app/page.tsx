"use client";

import { useEffect, useState } from "react";
import type { Stats, ScrapeStatus } from "@/lib/api";

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [status, setStatus] = useState<ScrapeStatus | null>(null);
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, statusRes] = await Promise.all([
          fetch("http://localhost:3000/stats").then((r) => r.json()),
          fetch("http://localhost:3000/status").then((r) => r.json()),
        ]);
        setStats(statsRes);
        setStatus(statusRes);
      } catch {
        // API not running
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer — remaining time on current profile
  useEffect(() => {
    if (!status?.nextDelayEnd) {
      setCountdown("");
      return;
    }
    const tick = () => {
      const end = new Date(status.nextDelayEnd!).getTime();
      const now = Date.now();
      const diff = Math.max(0, end - now);
      const min = Math.floor(diff / 60000);
      const sec = Math.floor((diff % 60000) / 1000);
      setCountdown(diff > 0 ? `${min}:${sec.toString().padStart(2, "0")}` : "Ready");
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [status?.nextDelayEnd]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={stats?.total ?? "..."} />
        <StatCard label="With Email" value={stats?.withEmail ?? "..."} color="text-green-400" />
        <StatCard label="Verified" value={stats?.verified ?? "..."} color="text-teal-400" />
        <StatCard label="Today" value={stats?.session?.profilesViewedToday ?? "..."} sub={`/ ${stats?.session?.dailyLimit ?? 80}`} />
      </div>

      {/* Session Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Session Profiles" value={stats?.session?.sessionProfileCount ?? 0} sub={`/ ${stats?.session?.sessionMaxProfiles ?? 25}`} />
        <StatCard
          label="Session Time"
          value={stats?.session?.sessionElapsedSeconds ? `${Math.floor(stats.session.sessionElapsedSeconds / 60)}m` : "0m"}
          sub={`/ ${stats?.session?.sessionDurationMinutes ?? 30}m`}
        />
        <StatCard label="Errors" value={stats?.session?.consecutiveErrors ?? 0} color={stats?.session?.consecutiveErrors ? "text-red-400" : "text-gray-400"} />
        <StatCard label="Status" value={status?.isRunning ? "RUNNING" : "IDLE"} color={status?.isRunning ? "text-green-400" : "text-gray-500"} />
      </div>

      {/* Live Scraping Status */}
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Live Scraping Status</h2>
          {status?.isRunning && (
            <span className="flex items-center gap-2 text-sm text-green-400">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Active
            </span>
          )}
        </div>

        {status?.isRunning ? (
          <div className="space-y-3">
            {/* Current Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-gray-800 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">Current Profile</div>
                <div className="text-sm font-medium truncate">{status.currentProfile || "Loading..."}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Profile {status.currentProfileIndex} / {status.totalProfilesOnPage}
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">Search Query</div>
                <div className="text-sm font-medium truncate">{status.currentQuery || "..."}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {status.currentLocation} | Page {status.currentPage}
                </div>
              </div>
            </div>

            {/* Timer */}
            {countdown && countdown !== "Ready" && (
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <div className="text-xs text-gray-500 mb-1">Remaining Time</div>
                <div className="text-3xl font-mono font-bold text-teal-400">{countdown}</div>
              </div>
            )}

            {/* Last Action */}
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-500 mb-1">Last Action</div>
              <div className="text-sm">{status.lastAction}</div>
            </div>

            {/* Recent Logs */}
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-500 mb-2">Recent Activity</div>
              <div className="space-y-1 max-h-60 overflow-y-auto font-mono text-xs">
                {status.logs?.map((log, i) => (
                  <div key={i} className={`${log.includes("ERROR") || log.includes("BLOCK") ? "text-red-400" : log.includes("SAVED") || log.includes("Follow") ? "text-green-400" : log.includes("SCROLL") || log.includes("DELAY") ? "text-gray-600" : "text-gray-400"}`}>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg mb-2">No active scraping session</p>
            <p className="text-sm">Go to <a href="/scrape" className="text-teal-400 hover:underline">Scrape</a> to start one</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: any; sub?: string; color?: string }) {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 p-4">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className={`text-2xl font-bold ${color || "text-white"}`}>
        {value}
        {sub && <span className="text-sm font-normal text-gray-500 ml-1">{sub}</span>}
      </div>
    </div>
  );
}
