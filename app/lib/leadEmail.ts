import { SITE_URL } from "./site";

// Mail reçu sur contact@acquiz.fr à chaque envoi du formulaire, aux couleurs d'Acquiz Agency.

export type Lead = {
  prenom: string;
  email: string;
  telephone: string;
  site: string;
  budget?: string;
  message?: string;
};

const CREAM = "#FBF9F1";
const CHARCOAL = "#332D2D";
const MUTED = "#857F7C";
const LINE = "#EAE6DD";
const FONT = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const TITLE_FONT = "Onest,Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

const budgets: Record<string, string> = {
  "<500": "Moins de 500 € / mois",
  "500-2000": "500 € – 2 000 € / mois",
  "2000-5000": "2 000 € – 5 000 € / mois",
  ">5000": "Plus de 5 000 € / mois",
};

export const isEmail = (value: string) => /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/.test(value);

// Les champs viennent d'un visiteur : on les échappe avant de les mettre dans le HTML.
const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const link = (href: string, label: string) =>
  `<a href="${escape(href)}" style="color:${CHARCOAL};text-decoration:underline;">${escape(label)}</a>`;

export function leadEmail(lead: Lead) {
  const { prenom, email, telephone, site, budget, message } = lead;
  const budgetLabel = budget ? budgets[budget] ?? budget : "Non précisé";
  const phone = telephone.replace(/[^\d+]/g, "");
  const domain = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(site.trim()) ? site.trim() : "";
  const mailto = isEmail(email)
    ? `mailto:${email}?subject=${encodeURIComponent("Votre demande d'audit – Acquiz Agency")}`
    : "";

  const rows: [string, string][] = [
    ["Prénom", escape(prenom)],
    ["Email", mailto ? link(`mailto:${email}`, email) : escape(email)],
    ["Téléphone", phone ? link(`tel:${phone}`, telephone) : escape(telephone)],
    ["Site / activité", domain ? link(/^https?:/i.test(domain) ? domain : `https://${domain}`, domain) : escape(site)],
    ["Budget mensuel", escape(budgetLabel)],
  ];

  const button = (href: string, label: string, filled: boolean) =>
    `<a href="${escape(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 24px;border-radius:999px;border:1px solid ${CHARCOAL};background:${filled ? CHARCOAL : "#FFFFFF"};color:${filled ? CREAM : CHARCOAL};font-family:${FONT};font-size:15px;font-weight:600;text-decoration:none;">${escape(label)}</a>`;

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Nouvelle demande d'audit</title>
</head>
<body style="margin:0;padding:0;background:${CREAM};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escape(prenom)} · ${escape(budgetLabel)} · ${escape(site)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid ${LINE};border-radius:20px;overflow:hidden;">
<tr><td align="center" style="background:${CHARCOAL};padding:28px 24px;">
<img src="${SITE_URL}/logo/wordmark-email.png" width="132" alt="Acquiz Agency" style="display:block;border:0;width:132px;height:auto;color:${CREAM};font-family:${TITLE_FONT};font-size:22px;font-weight:700;">
</td></tr>
<tr><td style="padding:32px 28px 8px;">
<span style="display:inline-block;padding:6px 14px;border:1px solid ${LINE};border-radius:999px;font-family:${FONT};font-size:13px;color:${MUTED};">Formulaire acquiz.fr</span>
<h1 style="margin:16px 0 0;font-family:${TITLE_FONT};font-size:26px;line-height:1.25;color:${CHARCOAL};">Nouvelle demande d'audit de <span style="background:${CHARCOAL};color:${CREAM};border-radius:6px;padding:0 8px;">${escape(prenom)}</span></h1>
<p style="margin:12px 0 0;font-family:${FONT};font-size:15px;line-height:1.6;color:${MUTED};">À recontacter sous 24h.</p>
</td></tr>
<tr><td style="padding:16px 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE};font-family:${FONT};">
<div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">${label}</div>
<div style="margin-top:4px;font-size:16px;line-height:1.5;color:${CHARCOAL};word-break:break-word;">${value}</div>
</td></tr>`,
  )
  .join("\n")}
</table>
</td></tr>
<tr><td style="padding:22px 28px 0;font-family:${FONT};">
<div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">Message</div>
<div style="margin-top:8px;padding:16px 18px;background:${CREAM};border-radius:12px;font-size:15px;line-height:1.6;color:${CHARCOAL};word-break:break-word;">${message ? escape(message).replace(/\r?\n/g, "<br>") : "Aucun message."}</div>
</td></tr>
<tr><td style="padding:26px 28px 22px;">
${mailto ? button(mailto, `Répondre à ${prenom}`, true) : ""}${phone ? button(`tel:${phone}`, "Appeler", !mailto) : ""}
</td></tr>
</table>
<p style="margin:18px 0 0;font-family:${FONT};font-size:12px;color:${MUTED};">Acquiz Agency · <a href="${SITE_URL}" style="color:${MUTED};">acquiz.fr</a></p>
</td></tr>
</table>
</body>
</html>`;

  const text = `Prénom: ${prenom}
Email: ${email}
Téléphone: ${telephone}
Site / activité: ${site}
Budget mensuel: ${budgetLabel}
Message: ${message || "—"}`;

  return { html, text };
}
