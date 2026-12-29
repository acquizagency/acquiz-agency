import { NextRequest, NextResponse } from "next/server";
import { isEmail, leadEmail } from "../../lib/leadEmail";

export async function POST(req: NextRequest) {
  const { prenom, email, telephone, site, budget, message } = await req.json();

  if (!prenom || !email || !telephone || !site) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;

  const lead = {
    prenom: String(prenom),
    email: String(email).trim(),
    telephone: String(telephone),
    site: String(site),
    budget: budget ? String(budget) : undefined,
    message: message ? String(message) : undefined,
  };
  const { html, text } = leadEmail(lead);

  if (apiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Acquiz Agency <noreply@acquiz.fr>",
        to: ["contact@acquiz.fr"],
        // « Répondre » écrit directement au prospect (seulement si l'adresse est valide,
        // sinon Resend refuserait l'envoi et la demande serait perdue).
        ...(isEmail(lead.email) && { reply_to: lead.email }),
        subject: `Nouvelle demande d'audit — ${lead.prenom}`,
        html,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Resend error:", await res.text());
      return NextResponse.json({ error: "Email send failed" }, { status: 500 });
    }
  } else {
    console.log("New lead:", { prenom, email, telephone, site, budget, message });
  }

  return NextResponse.json({ ok: true });
}
