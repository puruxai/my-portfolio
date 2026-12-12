import { NextRequest, NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; lastRequest: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 4;
const RECIPIENT_EMAIL = "purusottamdash0@gmail.com";

function stripHeaderInjection(str: string): string {
  return str.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(str: string): string {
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
    // 1. IP Rate Limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown_ip";
    const now = Date.now();
    const clientLimit = rateLimitMap.get(ip);

    if (clientLimit) {
      if (now - clientLimit.lastRequest < RATE_LIMIT_WINDOW_MS) {
        if (clientLimit.count >= MAX_REQUESTS_PER_WINDOW) {
          return NextResponse.json(
            {
              success: false,
              error: `Too many requests. Please wait a few minutes or email me directly at ${RECIPIENT_EMAIL}.`,
            },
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
    const { name, email, message, bot_check } = body ?? {};

    // 2. Honeypot Anti-Spam Check
    if (typeof bot_check === "string" && bot_check.trim() !== "") {
      return NextResponse.json({ success: true, message: "Received." }, { status: 200 });
    }

    // 3. Input Validation
    if (!name || typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim()) || email.trim().length > 150) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10 || message.trim().length > 4000) {
      return NextResponse.json(
        { success: false, error: "Please provide a message between 10 and 4000 characters." },
        { status: 400 }
      );
    }

    // 4. Require RESEND_API_KEY — never report false success when missing
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error("[Contact API] RESEND_API_KEY is missing. Email cannot be delivered.");
      return NextResponse.json(
        {
          success: false,
          error: `Unable to send the message because email delivery is not configured. Please email me directly at ${RECIPIENT_EMAIL}.`,
        },
        { status: 500 }
      );
    }

    // 5. Sanitize Inputs & Format Payload
    const cleanName = stripHeaderInjection(name);
    const cleanEmail = stripHeaderInjection(email);
    const cleanMessage = message.trim();
    const timestamp =
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " IST";

    const emailSubject = `New Portfolio Contact Message from ${cleanName}`;
    const textBody = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      "",
      "Message:",
      cleanMessage,
      "",
      `Time: ${timestamp}`,
      "Portfolio: Purusottam Dash Portfolio",
    ].join("\n");

    const htmlBody = `
      <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(cleanMessage).replace(/\n/g, "<br />")}</p>
      <hr />
      <p><small>Time: ${escapeHtml(timestamp)} | Purusottam Dash Portfolio</small></p>
    `;

    // 6. Send via Resend API
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: RECIPIENT_EMAIL,
        reply_to: cleanEmail,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      const errorData = await resendRes.json().catch(() => ({}));
      console.error("[Contact API Error] Resend failed:", errorData);
      return NextResponse.json(
        {
          success: false,
          error: `Unable to send the message. Please try again or contact me directly at ${RECIPIENT_EMAIL}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("[Contact API Server Error]", error);
    return NextResponse.json(
      {
        success: false,
        error: `Unable to send the message. Please try again or contact me directly at ${RECIPIENT_EMAIL}.`,
      },
      { status: 500 }
    );
  }
}
