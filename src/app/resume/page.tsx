import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import contactData from "@/data/knowledge/contact.json";

export const metadata: Metadata = {
  title: {
    absolute: "Resume – Purusottam Dash",
  },
  description:
    "Online resume for Purusottam Dash, B.Tech CSE (AI & ML) student at ITER, SOA University.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const pdfUrl = contactData.resumeDownloadPath;
  const viewerUrl = `${pdfUrl}#toolbar=0&navpanes=0&view=FitH`;

  return (
    <div className="min-h-screen md:h-dvh md:overflow-hidden flex flex-col bg-[#0b0f14] text-slate-100 font-sans">
      {/* Slim Top Bar */}
      <header className="w-full border-b border-slate-800 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-[#38bdf8] transition-colors rounded-md"
            >
              <ArrowLeft className="w-4 h-4 text-[#38bdf8]" />
              <span>Back to portfolio</span>
            </Link>
            <h1 className="hidden sm:block text-base font-semibold text-slate-100 border-l border-slate-800 pl-4">
              Resume – Purusottam Dash
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#111720] text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors"
            >
              <span>Open in new tab</span>
              <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
            </a>

            <a
              href={pdfUrl}
              download="Purusottam_Dash_Resume.pdf"
              className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Viewer Area */}
      <main className="flex-1 min-h-0 flex flex-col bg-[#0b0f14]">
        {/* Mobile-first fallback shown first on screens narrower than 768px */}
        <div className="md:hidden px-5 py-10 flex flex-col items-start gap-4 max-w-md mx-auto w-full">
          <h2 className="text-xl font-semibold text-slate-100">
            Resume – Purusottam Dash
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Inline PDF previews are not supported on many mobile browsers. You can
            open the resume directly in a new tab or download the PDF.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 w-full">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-[#111720] text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors"
            >
              <span>Open resume</span>
              <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
            </a>

            <a
              href={pdfUrl}
              download="Purusottam_Dash_Resume.pdf"
              className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Desktop & Tablet Inline PDF Viewer with native fallback */}
        <div className="hidden md:flex flex-1 min-h-0 flex-col w-full bg-[#0b0f14]">
          <object
            data={viewerUrl}
            type="application/pdf"
            aria-label="Purusottam Dash Resume PDF"
            className="w-full h-full flex-1 bg-[#0b0f14]"
          >
            <div className="px-6 py-16 flex flex-col items-start gap-4 max-w-lg mx-auto">
              <p className="text-base text-slate-300 leading-relaxed">
                This browser cannot display the PDF inline. Open the resume in a
                new tab or download the PDF file instead.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#111720] text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors"
                >
                  <span>Open resume</span>
                  <ExternalLink className="w-4 h-4 text-[#38bdf8]" />
                </a>

                <a
                  href={pdfUrl}
                  download="Purusottam_Dash_Resume.pdf"
                  className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </main>
    </div>
  );
}
