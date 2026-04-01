import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QodeOn Leads",
  description: "LinkedIn Lead Scraper Dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 flex items-center h-14 gap-8">
            <a href="/" className="font-bold text-lg text-teal-400">QodeOn Leads</a>
            <div className="flex gap-6 text-sm">
              <a href="/" className="text-gray-300 hover:text-white transition">Dashboard</a>
              <a href="/leads" className="text-gray-300 hover:text-white transition">Leads</a>
              <a href="/scrape" className="text-gray-300 hover:text-white transition">Scrape</a>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
