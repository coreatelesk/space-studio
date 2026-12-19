import { NextResponse } from "next/server";

interface EnquiryPayload {
  projectType?: string;
  city?: string;
  locality?: string;
  budget?: string;
  timeline?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  website?: string; // honeypot
}

const VALID_PROJECT_TYPES = new Set([
  "Full Home Interiors",
  "Single Room Design",
  "Kitchen & Wardrobe",
  "Renovation",
  "Commercial Interiors",
]);

const VALID_BUDGETS = new Set([
  "Below ₹10 Lakh",
  "₹10–20 Lakh",
  "₹20–40 Lakh",
  "₹40–75 Lakh",
  "₹75 Lakh–₹1 Crore",
  "Above ₹1 Crore",
  "Not Decided Yet",
]);

const VALID_TIMELINES = new Set([
  "Immediately",
  "Within 1–3 Months",
  "Within 3–6 Months",
  "Just Exploring",
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    const ten = digits.slice(2);
    return `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`;
  }
  return null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildHtmlEmail(data: {
  projectType: string;
  city: string;
  locality: string;
  budget: string;
  timeline: string;
  fullName: string;
  phone: string;
  email: string;
}): string {
  const rows = [
    ["Client Name", data.fullName],
    ["Phone Number", data.phone],
    ["Email", data.email || "Not provided"],
    ["Type of Project", data.projectType],
    ["City", data.city],
    ["Locality / Area", data.locality],
    ["Approximate Budget", data.budget],
    ["Project Timeline", data.timeline],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #d9dfd3;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#525b55;width:38%;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px 16px;border-bottom:1px solid #d9dfd3;font-size:14px;color:#242a26;font-weight:500;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background-color:#f3f1e8;font-family:Inter,Arial,sans-serif;color:#242a26;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #d9dfd3;">
      <tr>
        <td style="background-color:#173f35;padding:28px 32px;color:#f3f1e8;">
          <p style="margin:0;font-size:10px;letter-spacing:0.26em;text-transform:uppercase;color:#b7c96b;">
            THE SPACE STUDIO
          </p>
          <h1 style="margin:10px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.25;color:#ffffff;">
            New Project Enquiry
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#525b55;">
            A new residential or commercial project enquiry has been submitted through the website.
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #d9dfd3;border-collapse:collapse;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 32px;background-color:#f3f1e8;border-top:1px solid #d9dfd3;font-size:11px;color:#525b55;">
          Submitted via THE SPACE STUDIO Project Enquiry
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many enquiry attempts. Please try again in a few minutes." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as EnquiryPayload;

    // Honeypot check: silently succeed without sending email
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const projectType = body.projectType?.trim() ?? "";
    const city = body.city?.trim() ?? "";
    const locality = body.locality?.trim() ?? "";
    const budget = body.budget?.trim() ?? "";
    const timeline = body.timeline?.trim() ?? "";
    const fullName = body.fullName?.trim() ?? "";
    const rawPhone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";

    if (!VALID_PROJECT_TYPES.has(projectType)) {
      return NextResponse.json(
        { error: "Please select a valid project type." },
        { status: 400 },
      );
    }
    if (city.length < 2 || city.length > 80) {
      return NextResponse.json(
        { error: "Please enter a valid city." },
        { status: 400 },
      );
    }
    if (locality.length < 2 || locality.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid locality or area." },
        { status: 400 },
      );
    }
    if (!VALID_BUDGETS.has(budget)) {
      return NextResponse.json(
        { error: "Please select a valid budget range." },
        { status: 400 },
      );
    }
    if (!VALID_TIMELINES.has(timeline)) {
      return NextResponse.json(
        { error: "Please select a valid project timeline." },
        { status: 400 },
      );
    }
    if (fullName.length < 2 || fullName.length > 100) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 },
      );
    }

    const formattedPhone = normalizeIndianPhone(rawPhone);
    if (!formattedPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian phone number (+91)." },
        { status: 400 },
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.STUDIO_ENQUIRY_TO_EMAIL;
    const fromEmail =
      process.env.STUDIO_ENQUIRY_FROM_EMAIL ??
      "THE SPACE STUDIO <onboarding@resend.dev>";

    if (!resendApiKey || !toEmail) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet. Please set RESEND_API_KEY and STUDIO_ENQUIRY_TO_EMAIL in environment variables.",
        },
        { status: 503 },
      );
    }

    const html = buildHtmlEmail({
      projectType,
      city,
      locality,
      budget,
      timeline,
      fullName,
      phone: formattedPhone,
      email,
    });

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email || undefined,
        subject: `New Project Enquiry — ${projectType} (${city})`,
        html,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        { error: "Unable to send your enquiry right now. Please try again shortly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check your details and try again." },
      { status: 400 },
    );
  }
}
