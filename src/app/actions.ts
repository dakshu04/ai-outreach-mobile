
"use server";

type SearchSettingsInput = {
  niche: string;
  location: string;
};

export async function submitSearchSettings(data: SearchSettingsInput) {
  const res = await fetch(process.env.N8N_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      niche: data.niche,
      location: data.location,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to trigger automation");
  }
}
