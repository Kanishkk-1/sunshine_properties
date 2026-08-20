import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface EnquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  propertyId?: string;
  currency?: string;
  source?: string;
}

/**
 * Enquiry endpoint. Validates input, then forwards to a CRM if credentials are
 * configured via environment variables, otherwise logs to the server (so the
 * demo works with zero setup). Wire whichever CRM the client uses:
 *
 *   HUBSPOT_TOKEN        -> HubSpot contacts API
 *   ZOHO_WEBHOOK_URL     -> Zoho CRM webhook
 *   ENQUIRY_WEBHOOK_URL  -> generic webhook (Slack, Make, n8n, etc.)
 */
export async function POST(req: Request) {
  let body: EnquiryPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();

  // Minimal validation at the boundary.
  if (!name || (!email && !phone)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a name and an email or phone." },
      { status: 422 }
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "That email doesn't look right." },
      { status: 422 }
    );
  }

  const lead = {
    name,
    email,
    phone,
    message: (body.message ?? "").slice(0, 2000),
    propertyId: body.propertyId ?? null,
    currency: body.currency ?? null,
    source: body.source ?? "website",
    receivedAt: new Date().toISOString(),
  };

  try {
    const generic = process.env.ENQUIRY_WEBHOOK_URL || process.env.ZOHO_WEBHOOK_URL;
    if (generic) {
      await fetch(generic, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } else if (process.env.HUBSPOT_TOKEN) {
      await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.HUBSPOT_TOKEN}`,
        },
        body: JSON.stringify({
          properties: {
            firstname: name,
            email,
            phone,
            message: lead.message,
            hs_lead_status: "NEW",
          },
        }),
      });
    } else {
      // No CRM configured: log so the lead is at least captured server-side.
      console.info("[enquiry] new lead (no CRM configured):", lead);
    }
  } catch (err) {
    console.error("[enquiry] CRM forward failed:", err);
    // Don't fail the user's submission because a downstream CRM hiccuped.
  }

  return NextResponse.json({ ok: true });
}
