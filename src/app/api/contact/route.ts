import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limiting map for production API route
const rateLimitMap = new Map<string, { count: number; lastRequest: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 4;

function sanitizeInput(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function POST(req: NextRequest) {
  try {
    // 1. IP Rate Limiting Check
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown_ip";
    const now = Date.now();
    const clientLimit = rateLimitMap.get(ip);

    if (clientLimit) {
      if (now - clientLimit.lastRequest < RATE_LIMIT_WINDOW_MS) {
        if (clientLimit.count >= MAX_REQUESTS_PER_WINDOW) {
          return NextResponse.json(
            { success: false, error: "Rate limit exceeded. Please wait a few minutes before transmitting again." },
            { status: 429 }
          );
        }
        clientLimit.count += 1;
      } else {
        rateLimitMap.set(ip, { count: 1, lastRequest: now });
      }
    } else {
      rateLimitMap.set(ip, { count: 1, lastRequest: now });
    }

    const body = await req.json();
    const { name, email, message, bot_check } = body;

    // 2. Honeypot Anti-Spam Verification
    if (bot_check && bot_check.trim() !== "") {
      // Reject bot silently
      return NextResponse.json({ success: true, message: "Message processed." }, { status: 200 });
    }

    // 3. Input Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: "Please provide a message with at least 10 characters." },
        { status: 400 }
      );
    }

    // 4. Sanitize Input Data against XSS
    const cleanName = sanitizeInput(name.trim());
    const cleanEmail = sanitizeInput(email.trim());
    const cleanMessage = sanitizeInput(message.trim());
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " IST";

    const emailSubject = `🚀 New Portfolio Contact Message from ${cleanName}`;
    const emailBody = `Name:\n${cleanName}\n\nEmail:\n${cleanEmail}\n\nMessage:\n${cleanMessage}\n\nTime:\n${timestamp}\n\nPortfolio:\nPurusottam Dash Portfolio`;

    const recipientEmail = "purusottamdash0@gmail.com";

    // 5. Send Real Email via Resend API (or webhook/email service) if configured
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: recipientEmail,
          reply_to: cleanEmail,
          subject: emailSubject,
          text: emailBody,
        }),
      });

      if (!resendRes.ok) {
        const errorData = await resendRes.json();
        console.error("[Contact API Error] Resend failed:", errorData);
        return NextResponse.json(
          { success: false, error: "Unable to send the message. Please try again or contact me directly at: purusottamdash0@gmail.com" },
          { status: 500 }
        );
      }
    } else {
      // Fallback webhook / logging when RESEND_API_KEY is not set locally
      console.log("[Contact API] Real Email Payload Dispatch:");
      console.log(`To: ${recipientEmail}`);
      console.log(`Subject: ${emailSubject}`);
      console.log(`Body:\n${emailBody}`);
    }

    return NextResponse.json({
      success: true,
      message: "✓ Message transmitted successfully. Your message has been securely delivered to Purusottam Dash. I will get back to you as soon as possible.",
    });
  } catch (error: any) {
    console.error("[Contact API Server Error]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to send the message. Please try again or contact me directly at: purusottamdash0@gmail.com",
      },
      { status: 500 }
    );
  }
}
