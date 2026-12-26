"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, FileText, Download, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";
import Reveal from "@/components/Reveal";
import contactData from "@/data/knowledge/contact.json";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    bot_check: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
      className="w-full max-w-5xl mx-auto px-5 sm:px-6 py-12 md:py-16 border-t border-slate-800"
    >
      <Reveal>
        <div className="mb-8 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            Contact
          </h2>
          <p className="mt-1.5 text-base text-slate-400">
            Reach out about AI/ML or Data Science internships, projects, or collaboration.
          </p>
        </div>

        {/* Form and direct links side by side on desktop (md+), stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Form */}
          <div className="md:col-span-7 rounded-xl border border-slate-800 bg-[#111720] p-5 sm:p-6 text-left">
            {submitted ? (
              <div className="py-4 flex flex-col items-start gap-3">
                <div className="inline-flex items-center gap-2 text-[#38bdf8] font-semibold text-base">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Message sent</span>
                </div>
                <p className="text-base text-slate-300 leading-relaxed">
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
                  className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#38bdf8] hover:underline cursor-pointer"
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
                    className="p-3.5 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-slate-200"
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
                    className="min-h-[44px] w-full rounded-md bg-[#0b0f14] border border-slate-700 px-3.5 py-2.5 text-base text-slate-100 placeholder-slate-500 focus:border-[#38bdf8]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-slate-200"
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
                    className="min-h-[44px] w-full rounded-md bg-[#0b0f14] border border-slate-700 px-3.5 py-2.5 text-base text-slate-100 placeholder-slate-500 focus:border-[#38bdf8]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-slate-200"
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
                    className="w-full rounded-md bg-[#0b0f14] border border-slate-700 px-3.5 py-2.5 text-base text-slate-100 placeholder-slate-500 focus:border-[#38bdf8] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#38bdf8] text-[#081018] text-sm font-semibold hover:bg-[#7dd3fc] hover:-translate-y-0.5 transition-all duration-150 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Links */}
          <div className="md:col-span-5 rounded-xl border border-slate-800 bg-[#111720] p-5 sm:p-6 flex flex-col gap-2 text-left">
            <h3 className="text-lg font-semibold text-slate-100 mb-1">Direct links</h3>
            <a
              href={`mailto:${contactData.email}`}
              className="min-h-[44px] inline-flex items-center gap-3 text-sm lg:text-base text-slate-300 hover:text-[#38bdf8] transition-colors break-words"
            >
              <Mail className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>{contactData.email}</span>
            </a>

            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-3 text-base text-slate-300 hover:text-[#38bdf8] transition-colors"
            >
              <GitHub className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>github.com/puruxai</span>
            </a>

            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-3 text-base text-slate-300 hover:text-[#38bdf8] transition-colors"
            >
              <LinkedIn className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>LinkedIn Profile</span>
            </a>

            <Link
              href="/resume"
              className="min-h-[44px] inline-flex items-center gap-3 text-base text-slate-300 hover:text-[#38bdf8] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>View resume</span>
            </Link>

            <a
              href={contactData.resumeDownloadPath}
              download="Purusottam_Dash_Resume.pdf"
              className="min-h-[44px] inline-flex items-center gap-3 text-base text-slate-300 hover:text-[#38bdf8] transition-colors"
            >
              <Download className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
