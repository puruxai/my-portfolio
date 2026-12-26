"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, X } from "lucide-react";
import contactData from "@/data/knowledge/contact.json";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isResumePage = pathname === "/resume";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (isResumePage) return;

    const sectionIds = ["projects", "experience", "skills", "education", "certifications", "contact"];

    const updateScrollState = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 380);

      if (y < 180) {
        setActiveSection("");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      const offset = 120;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = id;
          }
        }
      }

      if (current === "education" || current === "certifications") {
        setActiveSection("skills");
      } else {
        setActiveSection(current);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [isResumePage]);

  if (isResumePage) {
    return <>{children}</>;
  }

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f14] text-slate-100 font-sans">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full bg-[#0b0f14] border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="min-h-[44px] inline-flex items-center text-base font-semibold tracking-tight text-slate-100 hover:text-[#38bdf8] transition-colors"
          >
            Purusottam Dash
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-2 text-sm font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`min-h-[44px] px-3 inline-flex items-center rounded-md transition-colors ${
                    isActive
                      ? "text-[#38bdf8] bg-[#111720]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <Link
              href="/resume"
              className="ml-2 min-h-[44px] px-4 inline-flex items-center rounded-md bg-[#38bdf8] text-[#081018] font-semibold hover:bg-[#7dd3fc] transition-colors"
            >
              Resume
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center -mr-2 text-slate-200 hover:text-white rounded-md cursor-pointer"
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
            className="md:hidden border-t border-slate-800 bg-[#0b0f14] px-5 py-3 flex flex-col gap-1 text-base"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[44px] px-3 inline-flex items-center rounded-md transition-colors ${
                    isActive
                      ? "text-[#38bdf8] bg-[#111720] font-medium"
                      : "text-slate-200 hover:text-[#38bdf8]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#38bdf8] text-[#081018] font-semibold text-sm hover:bg-[#7dd3fc] transition-colors"
            >
              Resume
            </Link>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 w-full pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800 bg-[#0b0f14] py-6 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-400">
          <p>{contactData.name} — {contactData.location}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contactData.email}`}
              className="min-h-[44px] min-w-[44px] px-1.5 inline-flex items-center hover:text-slate-100 transition-colors"
            >
              {contactData.email}
            </a>
            <Link
              href="/resume"
              className="min-h-[44px] min-w-[44px] px-1.5 inline-flex items-center justify-center hover:text-slate-100 transition-colors"
            >
              Resume
            </Link>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] px-1.5 inline-flex items-center justify-center hover:text-slate-100 transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] px-1.5 inline-flex items-center justify-center hover:text-slate-100 transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#111720] text-slate-200 hover:border-slate-600 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 text-[#38bdf8]" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top button when scrolled */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-[#111720] text-slate-100 text-sm font-medium shadow-md hover:border-slate-500 hover:bg-[#161e2a] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-[#38bdf8]" />
          <span className="hidden sm:inline">Top</span>
        </button>
      )}
    </div>
  );
}
