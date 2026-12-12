"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import contactData from "@/data/knowledge/contact.json";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f14] text-slate-100 font-sans">
      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#0b0f14] border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="text-base font-semibold tracking-tight text-slate-100 hover:text-[#38bdf8] transition-colors"
          >
            Purusottam Dash
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactData.resumeDownloadPath}
              download="Purusottam_Dash_Resume.pdf"
              className="px-3.5 py-1.5 rounded-md bg-[#38bdf8] text-[#081018] font-semibold hover:bg-[#7dd3fc] transition-colors"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 -mr-2 text-slate-300 hover:text-white"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-800 bg-[#0b0f14] px-6 py-4 flex flex-col gap-3 text-base"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-slate-200 hover:text-[#38bdf8] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactData.resumeDownloadPath}
              download="Purusottam_Dash_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#38bdf8] text-[#081018] font-semibold text-sm"
            >
              Download Resume
            </a>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 w-full">
        {children}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="w-full border-t border-slate-800 bg-[#0b0f14] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-400">
          <p>{contactData.name} — {contactData.location}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${contactData.email}`}
              className="hover:text-slate-100 transition-colors"
            >
              {contactData.email}
            </a>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-100 transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-100 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
