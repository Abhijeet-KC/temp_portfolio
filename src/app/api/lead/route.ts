import { NextResponse } from "next/server";
import { getRecentLeads, insertLead } from "@/lib/demo-db";

type LeadPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;

  const name = body.name?.toString().trim();
  const email = body.email?.toString().trim();
  const message = body.message?.toString().trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  insertLead({ name, email, message });

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          source: "portfolio-site",
          submittedAt: new Date().toISOString(),
        }),
      });
    } catch {
      return NextResponse.json(
        { error: "Unable to forward lead at the moment" },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

export async function GET() {
  const leads = getRecentLeads(10);

  return NextResponse.json({ count: leads.length, leads }, { status: 200 });
}
