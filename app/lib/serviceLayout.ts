// Contenu de mise en page des pages services : repères, constat et méthode.
// Quand `replaces` est renseigné, le bloc de services.ts du même titre est
// présenté sous cette forme au lieu d'être répété plus bas.

type Card = { title: string; text: string };

export type ServiceLayout = {
  facts: { value: string; label: string }[];
  constat: { title: string; text: string; cards: Card[]; replaces?: string };
  method: { title: string; steps: Card[]; replaces?: string };
};

const budget = { value: "1 000 €", label: "de budget publicitaire mensuel conseillé au minimum" };
const audit = { value: "24h", label: "pour un premier retour sur votre audit gratuit" };

export const serviceLayouts: Record<string, ServiceLayout> = {
  "meta-ads": {
    facts: [
      { value: "CAPI", label: "Pixel et API de conversions vérifiés avant le lancement" },
      { value: "2 sem.", label: "pour les premiers signaux, en général" },
      budget,
    ],
    constat: {
      title: "Pourquoi tant de campagnes Meta échouent",
      text: "Nous traitons ces quatre points avant même de parler d'augmenter le budget. Un bon réglage de base vaut mieux qu'une dépense supplémentaire.",
      replaces: "Pourquoi tant de campagnes Meta échouent",
      cards: [
        { title: "Un suivi mal configuré", text: "L'algorithme est privé de données fiables pour optimiser." },
        { title: "Un budget dispersé", text: "Trop de campagnes se partagent le même budget." },
        { title: "Des créas peu testées", text: "Sans tests, impossible de savoir quel message fait réagir." },
        { title: "Une page qui décroche", text: "La page de destination ne prolonge pas la promesse de l'annonce." },
      ],
    },
    method: {
      title: "Votre campagne Meta Ads en 4 étapes",
      steps: [
        { title: "Audit et objectif", text: "Compte, Pixel, API de conversions et campagnes actuelles. Nous fixons un coût d'acquisition cible." },
        { title: "Structure et créas", text: "Campagnes, audiences et premières créas à tester : vidéos, visuels, carrousels." },
        { title: "Lancement", text: "Mise en ligne une fois le suivi vérifié, puis phase d'apprentissage." },
        { title: "Optimisation", text: "Tests créatifs, ajustement des budgets et reporting clair." },
      ],
    },
  },
  "google-ads": {
    facts: [
      { value: "4", label: "formats pilotés : Search, Shopping, Performance Max et YouTube" },
      { value: "Suivi", label: "des conversions vérifié avant tout lancement" },
      audit,
    ],
    constat: {
      title: "Les erreurs qui coûtent cher",
      text: "Un compte Google Ads mal structuré consomme un budget très vite.",
      replaces: "Les erreurs qui coûtent cher",
      cards: [
        { title: "Des mots-clés trop larges", text: "Sans liste de mots-clés négatifs, le budget part sur des recherches inutiles." },
        { title: "Des enchères à l'aveugle", text: "Des enchères automatiques lancées sans suivi des conversions fiable." },
        { title: "Une page hors sujet", text: "Elle dégrade la conversion et la qualité de l'annonce." },
        { title: "PMax sans contrôle", text: "Performance Max laissé en pilote automatique, sans analyse." },
      ],
    },
    method: {
      title: "Votre compte Google Ads en 4 étapes",
      steps: [
        { title: "Audit et mots-clés", text: "État du compte, recherche de mots-clés et objectif de coût par lead ou par vente." },
        { title: "Structure", text: "Campagnes, groupes d'annonces, annonces et liste de mots-clés négatifs." },
        { title: "Lancement", text: "Suivi des conversions vérifié, puis mise en ligne." },
        { title: "Optimisation", text: "Termes de recherche, enchères, budgets et reporting clair." },
      ],
    },
  },
  "tiktok-ads": {
    facts: [
      { value: "UGC", label: "des briefs créateurs pour des vidéos qui ressemblent à du contenu natif" },
      { value: "API", label: "Pixel TikTok et Events API configurés" },
      audit,
    ],
    constat: {
      title: "Vos vidéos défilent sans arrêter personne ?",
      text: "Sur TikTok, la créa fait la différence bien avant le ciblage.",
      cards: [
        { title: "Des vidéos trop publicitaires", text: "Une publicité trop léchée est passée avant d'avoir livré son message." },
        { title: "Une seule créa", text: "Les audiences se lassent vite : sans renouvellement, les résultats s'essoufflent." },
        { title: "Aucun test d'accroche", text: "Les premières secondes décident de tout : il faut en comparer plusieurs." },
      ],
    },
    method: {
      title: "Votre campagne TikTok Ads en 4 étapes",
      steps: [
        { title: "Audit et angles", text: "Votre offre, votre cible et les angles à tester." },
        { title: "Scripts et tournage", text: "Hooks, scripts et briefs pour créateurs." },
        { title: "Lancement", text: "Pixel et Events API vérifiés, puis mise en ligne." },
        { title: "Tests et rotation", text: "Nous gardons ce qui performe et renouvelons le reste." },
      ],
    },
  },
  "linkedin-ads": {
    facts: [
      { value: "B2B", label: "ciblage par fonction, séniorité, secteur et taille d'entreprise" },
      { value: "CRM", label: "les leads sont suivis jusqu'à votre CRM" },
      audit,
    ],
    constat: {
      title: "Des clics chers et peu de leads qualifiés ?",
      text: "Sur LinkedIn, chaque imprécision se paie plus cher qu'ailleurs.",
      cards: [
        { title: "Une audience mal calibrée", text: "Trop large, le budget se gaspille. Trop étroite, les annonces ne se diffusent pas." },
        { title: "Un seul message pour tous", text: "Un directeur marketing et un directeur financier n'ont pas les mêmes préoccupations." },
        { title: "Des leads jamais suivis", text: "Sans suivi jusqu'au CRM, impossible de savoir lesquels deviennent clients." },
      ],
    },
    method: {
      title: "Votre campagne LinkedIn Ads en 4 étapes",
      steps: [
        { title: "Cible et offre", text: "Les fonctions à toucher et l'offre à leur proposer." },
        { title: "Messages et formats", text: "Un message par fonction, en image, vidéo, carrousel ou document." },
        { title: "Lancement", text: "Insight Tag, formulaires ou landing page, puis mise en ligne." },
        { title: "Optimisation", text: "Pilotage au coût par lead qualifié et reporting clair." },
      ],
    },
  },
  "snap-ads": {
    facts: [
      { value: "5 $", label: "de dépense minimale par jour annoncée par Snapchat" },
      { value: "6", label: "formats publicitaires, de la vidéo plein écran à la réalité augmentée" },
      budget,
    ],
    constat: {
      title: "Des publicités recyclées qui ne prennent pas ?",
      text: "Snapchat a son format et son rythme : il faut des créas pensées pour lui.",
      cards: [
        { title: "Des créas importées telles quelles", text: "Les adaptations dédiées à Snapchat obtiennent de meilleures performances." },
        { title: "Une accroche trop lente", text: "En plein écran vertical, le message doit arriver dès les premières secondes." },
        { title: "Pas de suivi", text: "Sans Snap Pixel, difficile d'optimiser sur vos vrais résultats." },
      ],
    },
    method: {
      title: "Lancer une campagne Snap Ads en 4 étapes",
      replaces: "Lancer une campagne Snap Ads en 4 étapes",
      steps: [
        { title: "Suivi", text: "Installer le Snap Pixel et, idéalement, l'API de conversions, puis vérifier les événements." },
        { title: "Objectif", text: "Choisir un objectif lié à votre résultat : ventes, leads ou installations d'application." },
        { title: "Créas", text: "Produire plusieurs vidéos verticales avec une accroche dès les premières secondes." },
        { title: "Apprentissage", text: "Laisser la campagne apprendre, puis couper les créas faibles et renouveler les autres." },
      ],
    },
  },
  "chatgpt-ads": {
    facts: [
      { value: "15 €", label: "de minimum quotidien indiqué par OpenAI pour les comptes en euros" },
      { value: "Bêta", label: "un canal jeune : on mesure avant d'augmenter" },
      { value: "UTM", label: "conversions suivies et reporting clair" },
    ],
    constat: {
      title: "Un nouveau canal, et beaucoup d'inconnues ?",
      text: "ChatGPT Ads a ses propres règles, qu'il vaut mieux connaître avant de dépenser.",
      cards: [
        { title: "Tous les secteurs ne sont pas admis", text: "OpenAI exclut ou encadre fortement plusieurs activités." },
        { title: "Des règles qui évoluent", text: "Le canal est en version bêta et ses conditions changent." },
        { title: "Une mesure à mettre en place", text: "Sans suivi des conversions, impossible de juger un test." },
      ],
    },
    method: {
      title: "Votre campagne ChatGPT Ads en 4 étapes",
      steps: [
        { title: "Éligibilité", text: "Nous vérifions que votre activité et votre compte peuvent annoncer." },
        { title: "Annonces et page", text: "Indices de contexte, titres, descriptions, images et page de destination." },
        { title: "Test", text: "Lancement avec un budget de test défini avec vous." },
        { title: "Décision", text: "Selon le coût par lead ou par vente : augmenter, ajuster ou arrêter." },
      ],
    },
  },
  "landing-page-cro": {
    facts: [
      { value: "72h", label: "de délai de livraison" },
      { value: "1", label: "seul objectif et un seul appel à l'action par page" },
      { value: "Mobile", label: "d'abord, avec un chargement rapide" },
    ],
    constat: {
      title: "Du trafic, mais peu de contacts ?",
      text: "Le meilleur budget publicitaire ne rattrape pas une page qui ne convertit pas.",
      cards: [
        { title: "Une promesse qui se perd", text: "Le visiteur ne retrouve pas sur la page l'annonce sur laquelle il a cliqué." },
        { title: "Trop d'objectifs", text: "Les menus et les liens multiples dispersent l'attention." },
        { title: "Un formulaire trop long", text: "Chaque champ inutile est une raison d'abandonner." },
      ],
    },
    method: {
      title: "Votre landing page en 4 étapes",
      steps: [
        { title: "Offre et objectif", text: "Votre cible, votre promesse et l'action attendue." },
        { title: "Texte et design", text: "Rédaction orientée conversion et design à votre identité." },
        { title: "Mise en ligne", text: "Développement, formulaire relié à votre messagerie et suivi des événements." },
        { title: "Tests", text: "Une fois le trafic en place, on compare titres, visuels et formulaires." },
      ],
    },
  },
};
