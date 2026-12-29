import { NextRequest, NextResponse } from "next/server";
import { confirmationEmail, isEmail, leadEmail } from "../../lib/leadEmail";

export async function POST(req: NextRequest) {
  const { prenom, email, telephone, site, budget, message, hp_check } = await req.json();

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

  if (!apiKey) {
    console.log("New lead:", lead);
    return NextResponse.json({ ok: true });
  }

  const send = (mail: Record<string, unknown>) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: "Acquiz Agency <noreply@acquiz.fr>", ...mail }),
    });

  const res = await send({
    to: ["contact@acquiz.fr"],
    // « Répondre » écrit directement au prospect (seulement si l'adresse est valide,
    // sinon Resend refuserait l'envoi et la demande serait perdue).
    ...(isEmail(lead.email) && { reply_to: lead.email }),
    subject: `Nouvelle demande d'audit — ${lead.prenom}`,
    html,
    text,
  });

  if (!res.ok) {
    console.error("Resend error:", await res.text());
    return NextResponse.json({ error: "Email send failed" }, { status: 500 });
  }

  // Confirmation au prospect. La demande est déjà arrivée : un échec ici ne doit pas
  // afficher d'erreur au visiteur. Un robot qui remplit le champ caché n'en reçoit pas.
  if (isEmail(lead.email) && !hp_check) {
    try {
      const confirmation = await send({
        to: [lead.email],
        reply_to: "contact@acquiz.fr",
        subject: "Nous avons bien reçu votre demande",
        ...confirmationEmail(lead.prenom),
      });
      if (!confirmation.ok) console.error("Resend confirmation error:", await confirmation.text());
    } catch (error) {
      console.error("Resend confirmation error:", error);
    }
  }

  return NextResponse.json({ ok: true });
}
