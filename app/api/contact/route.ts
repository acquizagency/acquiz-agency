import { NextRequest, NextResponse } from "next/server";
import { confirmationEmail, isEmail, leadEmail } from "../../lib/leadEmail";
import { allow } from "../../lib/rateLimit";

// Longueur maximale de chaque champ (le formulaire s'arrête à ces valeurs ; marge sur le message).
const limits = { prenom: 60, email: 254, telephone: 40, site: 200, budget: 20, message: 6000 };
const MAX_BODY = 20_000;

const refuse = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  // Seul le formulaire du site peut appeler cette adresse depuis un navigateur.
  const origin = req.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== req.headers.get("host"))) return refuse("Forbidden", 403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return refuse("Unsupported content type", 415);

  // x-real-ip est posé par Vercel : le visiteur ne peut pas le falsifier.
  const ip = req.headers.get("x-real-ip") ?? "inconnue";
  if (!allow(`ip:${ip}`, 5, 10 * 60_000)) return refuse("Too many requests", 429);

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return refuse("Payload too large", 413);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return refuse("Payload too large", 413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return refuse("Invalid request", 400);
  }
  if (!data || typeof data !== "object") return refuse("Invalid request", 400);

  const fields = {} as Record<keyof typeof limits, string>;
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    const value = data[key] ?? "";
    if (typeof value !== "string" || value.length > limits[key]) return refuse("Invalid request", 400);
    // Pas de retour à la ligne en dehors du message.
    fields[key] = (key === "message" ? value : value.replace(/[\r\n\t]+/g, " ")).trim();
  }
  const { prenom, email, telephone, site } = fields;
  if (!prenom || !email || !telephone || !site) return refuse("Missing required fields", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const lead = { ...fields, budget: fields.budget || undefined, message: fields.message || undefined };
  const { html, text } = leadEmail(lead);

  if (!apiKey) {
    // En ligne, sans clé, la demande serait perdue : on le signale au visiteur.
    if (process.env.NODE_ENV === "production") return refuse("Email unavailable", 500);
    console.log("New lead (aucune clé d'envoi configurée)");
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
  // Une seule confirmation par adresse et par heure, pour qu'on ne puisse pas inonder quelqu'un.
  if (isEmail(lead.email) && !data.hp_check && allow(`mail:${lead.email.toLowerCase()}`, 1, 60 * 60_000)) {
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
