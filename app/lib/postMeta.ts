// Thème et résumé « En bref » de chaque article. Le résumé ne reprend que ce que dit l'article.
export const categories = [
  "Stratégie",
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "LinkedIn Ads",
  "Snap Ads",
  "ChatGPT Ads",
  "Landing page",
] as const;

export type Category = (typeof categories)[number];

const meta: Record<string, { category: Category; summary: string }> = {
  "chatgpt-ads-france": {
    category: "ChatGPT Ads",
    summary:
      "La publicité dans ChatGPT est disponible en France, en version bêta et pour certains secteurs seulement. Le ciblage repose sur des indices de contexte, pas sur des mots-clés. Elle mérite un test limité si vos campagnes principales sont déjà rentables.",
  },
  "roas-calcul-objectif": {
    category: "Stratégie",
    summary:
      "Le ROAS se calcule en divisant le chiffre d'affaires généré par la publicité par les dépenses publicitaires. Il n'existe pas de bon ROAS universel : le repère à connaître est votre seuil de rentabilité, qui dépend de votre marge.",
  },
  "meta-ads-ou-google-ads": {
    category: "Stratégie",
    summary:
      "Google capte une demande qui existe déjà, Meta crée l'envie chez des personnes qui ne cherchaient rien. Les deux sont complémentaires, mais avec un budget limité mieux vaut concentrer ses moyens sur une seule plateforme.",
  },
  "landing-page-7-elements-conversion": {
    category: "Landing page",
    summary:
      "Une page qui convertit reprend la promesse de l'annonce, se comprend en quelques secondes et poursuit un seul objectif. Elle apporte des preuves vérifiables, répond aux objections, propose un formulaire court et s'affiche vite sur mobile.",
  },
  "cout-agence-publicite-en-ligne": {
    category: "Stratégie",
    summary:
      "La publicité en ligne n'a pas de prix fixe : vous fixez un budget média, auquel s'ajoutent les frais de gestion si vous déléguez. Comparez toujours ces deux lignes séparément.",
  },
  "agence-ou-freelance-publicite-en-ligne": {
    category: "Stratégie",
    summary:
      "Freelance ou agence : il n'y a pas de bonne réponse universelle, mais des critères clairs pour décider. Un expert indépendant entouré de spécialistes constitue une voie intermédiaire.",
  },
  "pixel-meta-api-conversions-tracking": {
    category: "Meta Ads",
    summary:
      "Le Pixel suit les actions depuis le navigateur, l'API de conversions les envoie depuis le serveur : Meta recommande de combiner les deux, avec déduplication. En France, ce suivi nécessite le consentement de l'internaute.",
  },
  "publicites-facebook-ne-convertissent-pas": {
    category: "Meta Ads",
    summary:
      "Avant d'augmenter le budget, cherchez la fuite dans cet ordre : le suivi, la cohérence entre l'annonce et la page, l'offre et les créas, puis la structure et les réglages du compte.",
  },
  "budget-publicitaire-debuter-meta-google-ads": {
    category: "Stratégie",
    summary:
      "Un budget de test se calcule : coût d'acquisition cible multiplié par le nombre de résultats nécessaires pour conclure. Notre repère habituel est d'au moins 1 000 € par mois et par plateforme.",
  },
  "landing-page-ou-site-web-publicite": {
    category: "Landing page",
    summary:
      "Un site web présente toute votre activité ; une landing page vise une seule action et reprend le message de l'annonce. Pour du trafic payant, une page dédiée est souvent plus efficace.",
  },
  "performance-max-google-ads": {
    category: "Google Ads",
    summary:
      "Performance Max diffuse vos annonces sur tous les canaux de Google à partir d'une seule campagne. Puissante lorsqu'elle est bien alimentée en conversions, elle peut aussi dépenser sans que l'on sache où va le budget.",
  },
  "erreurs-google-ads-budget": {
    category: "Google Ads",
    summary:
      "Les fuites de budget les plus fréquentes et les plus simples à corriger : un suivi des conversions absent, des termes de recherche jamais consultés et de mauvais réglages de réseau ou de zone géographique.",
  },
  "tiktok-ads-premiere-campagne": {
    category: "TikTok Ads",
    summary:
      "Installez le suivi avant tout, choisissez un objectif de vente ou de lead, puis testez plusieurs vidéos verticales au format TikTok. Les créas s'usent vite : renouvelez-les.",
  },
  "linkedin-ads-b2b-guide": {
    category: "LinkedIn Ads",
    summary:
      "LinkedIn permet de cibler par poste, entreprise ou secteur, au prix de clics généralement plus chers. La rentabilité dépend de la valeur d'un client et de la transformation de vos leads.",
  },
  "tarif-google-ads": {
    category: "Google Ads",
    summary:
      "Le prix d'un clic est fixé aux enchères. Pour estimer un budget, partez du nombre de contacts voulus et de leur coût : 40 leads à 25 € demandent environ 1 000 € de budget média, hors frais de gestion.",
  },
  "tarif-publicite-facebook-instagram": {
    category: "Meta Ads",
    summary:
      "Une publicité Facebook ou Instagram n'a pas de prix catalogue : Meta diffuse aux enchères et vous payez le plus souvent à l'affichage. Nous recommandons au minimum 1 000 € par mois de budget publicitaire.",
  },
  "publicite-snapchat-guide": {
    category: "Snap Ads",
    summary:
      "Créez votre compte Snapchat Ads Manager, installez le Snap Pixel, puis lancez des visuels verticaux. Snapchat indique une dépense minimale de 5 $ par jour et recommande 20 à 50 $.",
  },
  "meta-ads-vs-google-ads-ecommerce": {
    category: "Stratégie",
    summary:
      "Le choix dépend de ce que vos clients cherchent, de votre produit et de votre marge. Calculez votre ROAS d'équilibre (1 divisé par le taux de marge avant publicité) avant d'augmenter le budget.",
  },
};

export function getPostMeta(slug: string) {
  return meta[slug] ?? { category: "Stratégie" as Category, summary: "" };
}
