"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, X } from "lucide-react";
import contactData from "@/data/knowledge/contact.json";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isResumePage = pathname === "/resume";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (isResumePage) return;

    const sectionIds = [
      "home",
      "about",
      "projects",
      "experience",
      "skills",
      "education",
      "certifications",
      "contact",
    ];

    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      if (y < 140) {
        setActiveSection("home");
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
      let current = "home";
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
    <div className="min-h-screen flex flex-col bg-[#EFE9E4] text-[#141414] font-sans">
      {/* Slim Sticky Light Header */}
      <header
        className={`sticky top-0 z-40 w-full bg-[#EFE9E4]/95 backdrop-blur-sm border-b transition-[border-color] duration-150 ${
          scrolled ? "border-[#141414]/15" : "border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Initials in Orange Square */}
          <a
            href="#home"
            aria-label="Purusottam Dash — Home"
            className="min-h-[44px] min-w-[44px] inline-flex items-center group"
          >
            <span className="w-9 h-9 rounded-md bg-[#FF8A00] text-[#141414] inline-flex items-center justify-center font-extrabold text-sm tracking-tight transition-transform duration-150 group-hover:-translate-y-0.5">
              PD
            </span>
          </a>

          {/* Center Small Uppercase Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-1 text-xs font-semibold uppercase tracking-[0.08em]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-full transition-colors duration-150 ${
                    isActive
                      ? "text-[#141414] font-bold"
                      : "text-[#453f3a] hover:text-[#141414]"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#FF8A00]"
                    />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Black Resume Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/resume"
              className="min-h-[44px] px-5 inline-flex items-center justify-center rounded-full bg-[#141414] text-[#EFE9E4] text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#FF8A00] hover:text-[#141414] transition-colors duration-150"
            >
              Resume
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center -mr-2 text-[#141414] rounded-md cursor-pointer"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden fixed inset-0 z-50 bg-[#141414] text-[#EFE9E4] flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between h-12">
            <span className="w-9 h-9 rounded-md bg-[#FF8A00] text-[#141414] inline-flex items-center justify-center font-extrabold text-sm tracking-tight">
              PD
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/20 text-[#EFE9E4] hover:border-[#FF8A00] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-auto">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[48px] px-2 inline-flex items-center gap-3 text-3xl font-black uppercase tracking-[-0.03em] transition-colors ${
                    isActive
                      ? "text-[#FF8A00]"
                      : "text-[#EFE9E4] hover:text-[#FF8A00]"
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-5 min-h-[48px] px-6 rounded-full inline-flex items-center justify-center bg-[#FF8A00] text-[#141414] font-extrabold text-sm uppercase tracking-[0.08em]"
            >
              Resume
            </Link>
          </nav>

          <p className="text-sm text-[#b8b2ac] border-t border-white/10 pt-4">
            {contactData.email}
          </p>
        </div>
      )}

      <main id="top" className="flex-1 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#141414] border-t border-white/10 py-8 px-5 sm:px-8 text-[#b8b2ac]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
          <p>
            © {new Date().getFullYear()} {contactData.name}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/resume"
              className="min-h-[44px] min-w-[44px] px-2 inline-flex items-center justify-center hover:text-[#EFE9E4] transition-colors"
            >
              Resume
            </Link>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] px-2 inline-flex items-center justify-center hover:text-[#EFE9E4] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] min-w-[44px] px-2 inline-flex items-center justify-center hover:text-[#EFE9E4] transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-full bg-[#FF8A00] text-[#141414] font-bold text-xs uppercase tracking-wider hover:bg-[#ffa033] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
