"use client";

import { useEffect, useState } from "react";
import type { Lead } from "@/lib/api";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    hasEmail: false,
    hasPhone: false,
    hasWebsite: false,
    verified: false,
    industry: "",
    icp: "",
    location: "",
  });
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    fetch("http://localhost:3000/leads")
      .then((r) => r.json())
      .then((data) => {
        setLeads(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Get unique values for filter dropdowns
  const industries = [...new Set(leads.map((l) => l.industry).filter(Boolean))].sort();
  const icps = [...new Set(leads.map((l) => l.icpTag).filter(Boolean))].sort();
  const locations = [...new Set(leads.map((l) => l.location).filter(Boolean))].sort();

  // Apply filters
  const filtered = leads.filter((lead) => {
    if (search) {
      const q = search.toLowerCase();
      const match =
        lead.name.toLowerCase().includes(q) ||
        lead.company?.toLowerCase().includes(q) ||
        lead.title?.toLowerCase().includes(q) ||
        lead.email?.toLowerCase().includes(q) ||
        lead.location?.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.hasEmail && !lead.email) return false;
    if (filters.hasPhone && !lead.phone) return false;
    if (filters.hasWebsite && !lead.companyWebsite && !lead.websiteUrl) return false;
    if (filters.verified && !lead.emailVerified) return false;
    if (filters.industry && lead.industry !== filters.industry) return false;
    if (filters.icp && lead.icpTag !== filters.icp) return false;
    if (filters.location && lead.location !== filters.location) return false;
    return true;
  });

  const activeFilterCount = [
    filters.hasEmail,
    filters.hasPhone,
    filters.hasWebsite,
    filters.verified,
    filters.industry,
    filters.icp,
    filters.location,
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Leads</h1>
        <span className="text-sm text-gray-500">
          {filtered.length} / {leads.length} leads
        </span>
      </div>

      {/* Search & Filters */}
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-4 space-y-3">
        <input
          type="text"
          placeholder="Search by name, company, title, email, location..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-teal-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex flex-wrap gap-3 items-center">
          {/* Toggle filters */}
          <FilterToggle label="Has Email" active={filters.hasEmail} onClick={() => setFilters((f) => ({ ...f, hasEmail: !f.hasEmail }))} />
          <FilterToggle label="Has Phone" active={filters.hasPhone} onClick={() => setFilters((f) => ({ ...f, hasPhone: !f.hasPhone }))} />
          <FilterToggle label="Has Website" active={filters.hasWebsite} onClick={() => setFilters((f) => ({ ...f, hasWebsite: !f.hasWebsite }))} />
          <FilterToggle label="Verified" active={filters.verified} onClick={() => setFilters((f) => ({ ...f, verified: !f.verified }))} />

          {/* Dropdown filters */}
          <FilterSelect label="Industry" value={filters.industry} options={industries as string[]} onChange={(v) => setFilters((f) => ({ ...f, industry: v }))} />
          <FilterSelect label="ICP" value={filters.icp} options={icps as string[]} onChange={(v) => setFilters((f) => ({ ...f, icp: v }))} />
          <FilterSelect label="Location" value={filters.location} options={locations as string[]} onChange={(v) => setFilters((f) => ({ ...f, location: v }))} />

          {activeFilterCount > 0 && (
            <button
              className="text-xs text-red-400 hover:text-red-300"
              onClick={() => setFilters({ hasEmail: false, hasPhone: false, hasWebsite: false, verified: false, industry: "", icp: "", location: "" })}
            >
              Clear all ({activeFilterCount})
            </button>
          )}
        </div>
      </div>

      {/* Leads List */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading leads...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No leads match your filters</div>
      ) : (
        <div className="space-y-2">
          {filtered.map((lead) => (
            <div key={lead.id} className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
              {/* Main row */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-800/50 transition"
                onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
              >
                {/* Photo */}
                <div className="w-12 h-12 rounded-full bg-gray-800 flex-shrink-0 overflow-hidden">
                  {lead.profilePhotoUrl ? (
                    <img src={lead.profilePhotoUrl} alt={lead.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600 text-lg font-bold">
                      {lead.name.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium truncate">{lead.name}</span>
                    {lead.icpTag && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-900/50 text-teal-400 uppercase">{lead.icpTag}</span>
                    )}
                    {lead.leadScore && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${lead.leadScore >= 70 ? "bg-green-900/50 text-green-400" : lead.leadScore >= 40 ? "bg-yellow-900/50 text-yellow-400" : "bg-gray-800 text-gray-500"}`}>
                        Score: {lead.leadScore}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-400 truncate">{lead.title || "No title"}</div>
                  <div className="text-xs text-gray-500 truncate">
                    {lead.company && <span>{lead.company}</span>}
                    {lead.company && lead.location && <span> | </span>}
                    {lead.location && <span>{lead.location}</span>}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {lead.email && (
                    <span className={`text-xs px-2 py-1 rounded ${lead.emailVerified ? "bg-green-900/50 text-green-400" : "bg-gray-800 text-gray-400"}`}>
                      {lead.emailVerified ? "Verified" : "Email"}
                    </span>
                  )}
                  {lead.phone && <span className="text-xs px-2 py-1 rounded bg-blue-900/50 text-blue-400">Phone</span>}
                  {(lead.companyWebsite || lead.websiteUrl) && <span className="text-xs px-2 py-1 rounded bg-purple-900/50 text-purple-400">Web</span>}
                  {lead.industry && <span className="text-xs px-2 py-1 rounded bg-gray-800 text-gray-400">{lead.industry}</span>}
                </div>

                {/* Expand arrow */}
                <div className="text-gray-600 text-sm">{expandedId === lead.id ? "^" : "v"}</div>
              </div>

              {/* Expanded details */}
              {expandedId === lead.id && (
                <div className="border-t border-gray-800 p-4 bg-gray-800/30 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Contact */}
                    <div className="space-y-2">
                      <h3 className="text-xs text-gray-500 font-semibold uppercase">Contact</h3>
                      {lead.email && <Detail label="Email" value={lead.email} badge={lead.emailVerified ? "Verified" : undefined} />}
                      {lead.phone && <Detail label="Phone" value={lead.phone} />}
                      {lead.companyWebsite && <Detail label="Company Website" value={lead.companyWebsite} link />}
                      {lead.websiteUrl && <Detail label="Personal Website" value={lead.websiteUrl} link />}
                      <Detail label="LinkedIn" value={lead.linkedinUrl} link />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <h3 className="text-xs text-gray-500 font-semibold uppercase">Company</h3>
                      {lead.company && <Detail label="Company" value={lead.company} />}
                      {lead.industry && <Detail label="Industry" value={lead.industry} />}
                      {lead.companySize && <Detail label="Size" value={lead.companySize} />}
                      {lead.connectionCount && <Detail label="Connections" value={lead.connectionCount} />}
                      {lead.followerCount && <Detail label="Followers" value={lead.followerCount} />}
                    </div>
                  </div>

                  {/* About */}
                  {lead.about && (
                    <div>
                      <h3 className="text-xs text-gray-500 font-semibold uppercase mb-1">About</h3>
                      <p className="text-sm text-gray-300 whitespace-pre-wrap">{lead.about}</p>
                    </div>
                  )}

                  {/* Experience */}
                  {lead.experience && lead.experience.length > 0 && (
                    <div>
                      <h3 className="text-xs text-gray-500 font-semibold uppercase mb-1">Experience</h3>
                      <div className="space-y-1">
                        {lead.experience.map((exp: any, i: number) => (
                          <div key={i} className="text-sm">
                            <span className="text-gray-200">{exp.title}</span>
                            {exp.company && <span className="text-gray-500"> at {exp.company}</span>}
                            {exp.duration && <span className="text-gray-600"> ({exp.duration})</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {lead.education && lead.education.length > 0 && (
                    <div>
                      <h3 className="text-xs text-gray-500 font-semibold uppercase mb-1">Education</h3>
                      <div className="space-y-1">
                        {lead.education.map((edu: any, i: number) => (
                          <div key={i} className="text-sm">
                            <span className="text-gray-200">{edu.school}</span>
                            {edu.degree && <span className="text-gray-500"> - {edu.degree}</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {lead.skills && lead.skills.length > 0 && (
                    <div>
                      <h3 className="text-xs text-gray-500 font-semibold uppercase mb-1">Skills</h3>
                      <div className="flex flex-wrap gap-1">
                        {lead.skills.map((skill, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-400">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-gray-600">Scraped: {new Date(lead.scrapedAt).toLocaleString()}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterToggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      className={`text-xs px-3 py-1.5 rounded-lg border transition ${
        active ? "bg-teal-900/50 border-teal-700 text-teal-400" : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600"
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <select
      className="text-xs bg-gray-800 border border-gray-700 rounded-lg px-2 py-1.5 text-gray-400 focus:outline-none focus:border-teal-500"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{label}: All</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function Detail({ label, value, link, badge }: { label: string; value: string; link?: boolean; badge?: string }) {
  return (
    <div className="text-sm">
      <span className="text-gray-500">{label}: </span>
      {link ? (
        <a href={value} target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline break-all">{value}</a>
      ) : (
        <span className="text-gray-200 break-all">{value}</span>
      )}
      {badge && <span className="ml-2 text-[10px] px-1 py-0.5 rounded bg-green-900/50 text-green-400">{badge}</span>}
    </div>
  );
}
