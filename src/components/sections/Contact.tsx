"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  FileText,
  Download,
  Send,
  Check,
  Copy,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import Reveal from "@/components/Reveal";
import contactData from "@/data/knowledge/contact.json";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    bot_check: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactData.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (formData.name.trim().length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (formData.message.trim().length < 10) {
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          data.error ||
            `Unable to send the message. Please try again or email me directly at ${contactData.email}.`
        );
      }
    } catch {
      setErrorMessage(
        `Unable to send the message. Please email me directly at ${contactData.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#141414] text-[#EFE9E4] py-20 sm:py-24 px-5 sm:px-8"
    >
      <Reveal className="max-w-7xl mx-auto">
        <div className="mb-12 text-left">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#b8b2ac]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.25rem,6.2vw,5rem)] text-[#EFE9E4]">
            LET&apos;S WORK <span className="text-[#FF8A00]">TOGETHER</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Large Copy-to-Clipboard Email & Social Buttons */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <p className="text-[17px] sm:text-[18px] text-[#b8b2ac] leading-[1.65] max-w-lg">
              Open to AI/ML and Data Science internships, engineering roles, and project collaborations.
            </p>

            {/* Large Copy-to-Clipboard Email Action */}
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${contactData.email}`}
                className="group min-h-[48px] inline-flex flex-wrap items-center gap-3 text-left text-xl sm:text-2xl md:text-[26px] font-bold tracking-tight text-[#EFE9E4] hover:text-[#FF8A00] transition-colors cursor-pointer break-all"
              >
                <span className="underline decoration-white/25 underline-offset-4 group-hover:decoration-[#FF8A00]">
                  {contactData.email}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-[#1e1e1e] text-xs font-mono uppercase tracking-wider text-[#EFE9E4]">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF8A00]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#FF8A00]" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
              <a
                href={`mailto:${contactData.email}`}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#b8b2ac] hover:text-[#EFE9E4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF8A00]" />
                <span>Open default mail app</span>
              </a>
            </div>

            {/* Social & Resume Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={contactData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#1e1e1e] text-sm font-semibold text-[#EFE9E4] hover:border-[#FF8A00] hover:text-[#FF8A00] transition-colors"
              >
                <GitHub className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#1e1e1e] text-sm font-semibold text-[#EFE9E4] hover:border-[#FF8A00] hover:text-[#FF8A00] transition-colors"
              >
                <LinkedIn className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <Link
                href="/resume"
                className="min-h-[44px] px-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1e1e1e] text-sm font-semibold text-[#EFE9E4] hover:border-[#FF8A00] hover:text-[#FF8A00] transition-colors"
              >
                <FileText className="w-4 h-4 text-[#FF8A00]" />
                <span>View resume</span>
              </Link>

              <a
                href={contactData.resumeDownloadPath}
                download="Purusottam_Dash_Resume.pdf"
                className="min-h-[44px] px-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1e1e1e] text-sm font-semibold text-[#EFE9E4] hover:border-[#FF8A00] hover:text-[#FF8A00] transition-colors"
              >
                <Download className="w-4 h-4 text-[#FF8A00]" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6 rounded-3xl border border-white/15 bg-[#1e1e1e] p-6 sm:p-8 text-left">
            {submitted ? (
              <div className="py-4 flex flex-col items-start gap-3">
                <div className="inline-flex items-center gap-2 text-[#FF8A00] font-bold text-base">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Message sent</span>
                </div>
                <p className="text-[17px] text-[#b8b2ac] leading-relaxed">
                  Thank you for reaching out. Your message has been delivered to{" "}
                  {contactData.email}, and I will reply as soon as I can.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "", bot_check: "" });
                    setErrorMessage(null);
                  }}
                  className="min-h-[44px] inline-flex items-center text-sm font-bold text-[#FF8A00] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  name="bot_check"
                  value={formData.bot_check}
                  onChange={(e) =>
                    setFormData({ ...formData, bot_check: e.target.value })
                  }
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-950/70 border border-red-800 text-red-100 text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold text-[#EFE9E4]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="min-h-[44px] w-full rounded-xl bg-[#141414] border border-white/15 px-4 py-2.5 text-base text-[#EFE9E4] placeholder-[#8b8580] focus:border-[#FF8A00]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold text-[#EFE9E4]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="min-h-[44px] w-full rounded-xl bg-[#141414] border border-white/15 px-4 py-2.5 text-base text-[#EFE9E4] placeholder-[#8b8580] focus:border-[#FF8A00]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-semibold text-[#EFE9E4]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#141414] border border-white/15 px-4 py-2.5 text-base text-[#EFE9E4] placeholder-[#8b8580] focus:border-[#FF8A00] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF8A00] text-[#141414] text-sm font-bold uppercase tracking-wider hover:bg-[#ffa033] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
