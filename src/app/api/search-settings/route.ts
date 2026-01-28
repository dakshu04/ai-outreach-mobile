import { NextResponse } from "next/server";

type SearchSettingsInput = {
  niche: string;
  location: string;
};

export async function POST(req: Request) {
  const data = await req.json();

  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("❌ N8N_WEBHOOK_URL is undefined");
    return NextResponse.json(
      { ok: false, error: "Webhook URL not configured" },
      { status: 500 }
    );
  }

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return NextResponse.json({ ok: true });
}


