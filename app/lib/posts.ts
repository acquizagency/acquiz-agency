export type PostImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type PostBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "link"; before: string; anchor: string; href: string }
  | ({ type: "img" } & PostImage)
  | { type: "table"; label: string; headers: string[]; rows: string[][]; note?: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string; // ISO, dernière mise à jour importante
  faq?: { q: string; a: string }[];
  readingMinutes: number;
  image: PostImage;
  relatedServices: string[];
  relatedPosts: string[];
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "chatgpt-ads-france",
    title: "ChatGPT Ads en France : le guide de la publicité 2027",
    description:
      "ChatGPT Ads en France : qui voit les publicités, budget minimum, ciblage, formats, secteurs autorisés et comment lancer une première campagne.",
    date: "2026-12-22",
    readingMinutes: 7,
    image: {
      src: "/blog/photo-chatgpt-ads-france.jpg",
      alt: "Bulle de dialogue noire et petite carte vierge : la publicité sous les réponses de ChatGPT",
      width: 1200,
      height: 630,
    },
    relatedServices: ["chatgpt-ads", "google-ads", "landing-page-cro"],
    relatedPosts: ["cout-agence-publicite-en-ligne", "budget-publicitaire-debuter-meta-google-ads", "landing-page-ou-site-web-publicite"],
    faq: [
      {
        q: "ChatGPT Ads est-il disponible en France ?",
        a: "Le centre d'aide d'OpenAI classe la France comme disponible en décembre 2026. L'inscription en libre-service est réservée aux entreprises, entrepreneurs individuels compris, établies dans un pays listé.",
      },
      {
        q: "Combien coûte ChatGPT Ads ?",
        a: "Les annonces sont vendues aux enchères. OpenAI indique un budget quotidien minimum de 15 € pour les comptes en euros, sans engagement de dépense à l'ouverture du compte.",
      },
      {
        q: "Peut-on payer pour être cité dans les réponses de ChatGPT ?",
        a: "Non. OpenAI présente les publicités comme distinctes des réponses : elles apparaissent sous la réponse, dans un encart identifié.",
      },
      {
        q: "Qui voit les publicités dans ChatGPT ?",
        a: "Pas les abonnés Plus, Pro ou Business, ni les comptes identifiés comme appartenant à des mineurs.",
      },
    ],
    content: [
      {
        type: "p",
        text: "ChatGPT Ads est la publicité dans ChatGPT : des annonces identifiées, affichées sous certaines réponses, que les entreprises achètent dans l'Ads Manager d'OpenAI. La plateforme est encore en version bêta. Voici ce qu'il faut savoir avant de tester, d'après la documentation officielle consultée en décembre 2026.",
      },
      { type: "h2", text: "ChatGPT Ads est-il disponible en France ?" },
      {
        type: "p",
        text: "Oui : le centre d'aide d'OpenAI classe la France parmi les pays disponibles. L'entreprise qui annonce et qui est facturée doit être établie dans un pays listé. OpenAI mentionne aussi, pour les nouveaux marchés européens, un accès par son équipe commerciale ou par des partenaires : vérifiez ce que propose votre compte à l'inscription.",
      },
      { type: "link", before: "Source officielle : ", anchor: "disponibilité de ChatGPT Ads, centre d'aide OpenAI", href: "https://help.openai.com/articles/20001245" },
      { type: "h2", text: "Où s'affiche la publicité dans ChatGPT ?" },
      {
        type: "img",
        src: "/blog/chatgpt-ads-emplacement.png",
        alt: "Schéma de l'emplacement d'une publicité ChatGPT Ads : la question de l'utilisateur, puis la réponse de ChatGPT, puis un encart publicitaire identifié placé sous la réponse.",
        caption: "Schéma de principe : l'annonce apparaît sous la réponse, séparée de celle-ci.",
        width: 1200,
        height: 520,
      },
      {
        type: "ul",
        items: [
          "Les annonces apparaissent sous les réponses, et sont distinctes de celles-ci.",
          "Les abonnés Plus, Pro et Business n'en voient pas, ni les comptes identifiés comme appartenant à des mineurs.",
          "Aucune publicité n'est affichée à côté de contenus sensibles en matière de santé, de droit ou de finance.",
        ],
      },
      { type: "h2", text: "Tarif et budget minimum de ChatGPT Ads" },
      {
        type: "table",
        label: "Objectifs, facturation et budget de ChatGPT Ads",
        headers: ["Objectif", "Facturation"],
        rows: [
          ["Vues", "Au coût pour 1 000 affichages (CPM)"],
          ["Clics", "Au coût par clic (CPC)"],
          ["Conversions", "Au clic ou aux 1 000 affichages, avec une optimisation vers la conversion"],
        ],
        note: "Budget quotidien minimum : 15 € pour un compte en euros, calculé en moyenne sur 7 jours. Source : centre d'aide OpenAI, décembre 2026.",
      },
      {
        type: "p",
        text: "Vous ne payez pas à la conversion. Pour démarrer au coût par clic, OpenAI suggère une enchère maximale de 3 à 5 dollars. Ce plancher de 15 € par jour permet de diffuser, pas forcément de conclure : prévoyez assez de clics pour juger si la campagne est rentable.",
      },
      { type: "h2", text: "Le ciblage : des indices de contexte, pas des mots-clés" },
      {
        type: "p",
        text: "Vous décrivez à OpenAI les situations dans lesquelles votre offre est pertinente, avec des « context hints ». Ce ne sont ni des mots-clés exacts ni des règles de ciblage, et ils ne garantissent pas l'affichage. Vous pouvez aussi cibler un pays et, selon les disponibilités, des régions, des villes ou des codes postaux.",
      },
      {
        type: "p",
        text: "Pour les campagnes visant l'Espace économique européen, OpenAI déconseille les audiences personnalisées tant que la personnalisation publicitaire n'y est pas disponible.",
      },
      { type: "h2", text: "Formats des annonces" },
      {
        type: "table",
        label: "Spécifications des annonces ChatGPT Ads",
        headers: ["Élément", "Spécification"],
        rows: [
          ["Titre", "50 caractères maximum"],
          ["Description", "100 caractères maximum"],
          ["Image carrée", "1:1, 1200 × 1200 px"],
          ["Image paysage", "16:9, 1200 × 675 px"],
          ["Carrousel", "4 à 6 images carrées"],
        ],
        note: "Source : centre d'aide OpenAI, décembre 2026. Certains formats sont encore en cours de déploiement.",
      },
      { type: "h2", text: "Quels secteurs peuvent annoncer ?" },
      {
        type: "p",
        text: "OpenAI limite pour l'instant la publicité principalement aux biens de consommation, aux services locaux, au voyage et aux expériences, ainsi qu'aux produits numériques et à la formation. L'alcool, le tabac, les jeux d'argent, les contenus politiques et les offres d'emploi ou de logement sont notamment exclus. Hors des États-Unis, la santé et le juridique sont généralement interdits, et la finance très encadrée. Les règles changent souvent : lisez la politique publicitaire avant de vous lancer.",
      },
      { type: "h2", text: "Comment lancer une première campagne ChatGPT Ads" },
      {
        type: "ul",
        items: [
          "Vérifier que votre activité est autorisée par la politique publicitaire d'OpenAI",
          "Créer un compte dans l'Ads Manager (ads.openai.com) au nom de votre entreprise",
          "Préparer une page de destination claire, rapide et cohérente avec l'annonce",
          "Mettre en place la mesure des conversions et ajouter des paramètres UTM à vos liens",
          "Rédiger des indices de contexte précis et plusieurs variantes d'annonces",
          "Démarrer avec un budget de test, puis juger sur le coût par lead ou par vente",
        ],
      },
      { type: "h2", text: "Faut-il tester ChatGPT Ads maintenant ?" },
      {
        type: "p",
        text: "C'est un canal jeune : peu de recul, des règles qui évoluent et une mesure moins mature que sur Google ou Meta. Il mérite un test limité si votre secteur est autorisé, si vos clients se renseignent avant d'acheter et si vos campagnes principales sont déjà rentables. Sinon, consolidez d'abord vos leviers existants.",
      },
      {
        type: "p",
        text: "Vous hésitez à y consacrer un budget ? Notre audit gratuit fait le point sur vos campagnes actuelles et sur la place que ChatGPT Ads pourrait y prendre.",
      },
      { type: "link", before: "Vous préférez être accompagné ? Découvrez notre offre ", anchor: "agence ChatGPT Ads", href: "/services/chatgpt-ads" },
    ],
  },
  {
    slug: "roas-calcul-objectif",
    title: "ROAS : comment le calculer et quel objectif viser ?",
    description:
      "Définition, formule et exemples : découvrez comment calculer votre ROAS, le comparer à votre marge et fixer un objectif réaliste pour vos campagnes.",
    date: "2026-11-11",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-roas-calcul-objectif.jpg",
      alt: "Balance penchant vers une pile de pièces : le retour sur les dépenses publicitaires",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads", "landing-page-cro"],
    relatedPosts: ["budget-publicitaire-debuter-meta-google-ads", "publicites-facebook-ne-convertissent-pas"],
    content: [
      {
        type: "p",
        text: "Le ROAS est l'indicateur le plus cité en publicité en ligne, et l'un des plus mal compris. Un ROAS de 3 est-il bon ? Cela dépend entièrement de votre marge. Voici comment le calculer, l'interpréter et fixer un objectif qui a du sens pour votre activité.",
      },
      { type: "h2", text: "Qu'est-ce que le ROAS ?" },
      {
        type: "p",
        text: "ROAS signifie Return On Ad Spend, soit le retour sur dépenses publicitaires. Il mesure le chiffre d'affaires généré pour chaque euro dépensé en publicité.",
      },
      { type: "h2", text: "La formule du ROAS" },
      {
        type: "p",
        text: "ROAS = chiffre d'affaires généré par la publicité ÷ dépenses publicitaires.",
      },
      {
        type: "p",
        text: "Exemple : vous dépensez 1 000 € en publicité et vos campagnes génèrent 3 000 € de chiffre d'affaires. Votre ROAS est de 3 (ou 300 %) : chaque euro investi en rapporte trois.",
      },
      {
        type: "img",
        src: "/blog/formule-roas.png",
        alt: "Schéma de la formule du ROAS : le chiffre d'affaires généré par la publicité divisé par les dépenses publicitaires. Exemple : 3 000 € de ventes pour 1 000 € dépensés donnent un ROAS de 3.",
        caption: "La formule du ROAS, avec un exemple chiffré.",
        width: 1200,
        height: 420,
      },
      { type: "h2", text: "ROAS et rentabilité : ne pas les confondre" },
      {
        type: "p",
        text: "Le ROAS parle de chiffre d'affaires, pas de bénéfice. Un ROAS de 3 peut être très rentable pour une activité à forte marge… et déficitaire pour une autre. Le bon repère est le ROAS de rentabilité, c'est-à-dire le ROAS en dessous duquel vous perdez de l'argent sur chaque vente.",
      },
      {
        type: "p",
        text: "ROAS de rentabilité = 1 ÷ taux de marge brute.",
      },
      {
        type: "ul",
        items: [
          "Marge brute de 50 % : seuil de rentabilité à 2 (1 ÷ 0,5)",
          "Marge brute de 40 % : seuil de rentabilité à 2,5 (1 ÷ 0,4)",
          "Marge brute de 25 % : seuil de rentabilité à 4 (1 ÷ 0,25)",
        ],
      },
      {
        type: "p",
        text: "Au-dessus de ce seuil, la vente dégage une marge après coût publicitaire. En dessous, la vente coûte plus qu'elle ne rapporte, avant prise en compte de la valeur à vie du client.",
      },
      { type: "h2", text: "Quel ROAS viser ?" },
      {
        type: "p",
        text: "Il n'existe pas de bon ROAS universel. Votre objectif dépend de trois éléments : votre marge, votre modèle (achat unique ou récurrent) et vos autres coûts (livraison, frais fixes). Fixez d'abord votre seuil de rentabilité, puis visez un ROAS qui laisse une marge confortable au-dessus.",
      },
      {
        type: "p",
        text: "Si vos clients rachètent, vous pouvez accepter un ROAS plus faible sur le premier achat, car la valeur à vie du client compense. À l'inverse, pour un produit acheté une seule fois, le premier achat doit être rentable.",
      },
      { type: "h2", text: "Les limites du ROAS affiché par les plateformes" },
      {
        type: "p",
        text: "Le ROAS que vous voyez dans Meta Ads ou Google Ads dépend de la fenêtre d'attribution choisie, de la qualité du suivi et de la manière dont chaque plateforme s'attribue les ventes. Deux plateformes peuvent revendiquer la même vente. Il est donc essentiel de recouper ces chiffres avec vos données réelles (outil de paiement, CRM).",
      },
      { type: "h2", text: "Comment améliorer son ROAS" },
      {
        type: "ul",
        items: [
          "Fiabiliser le tracking : Pixel, API de conversions et événements correctement configurés",
          "Tester les créas : le visuel et l'accroche sont le premier levier de performance",
          "Optimiser la landing page : un meilleur taux de conversion améliore le ROAS sans toucher au budget",
          "Augmenter le panier moyen : offres groupées, ventes additionnelles",
          "Structurer les campagnes : moins de campagnes, mieux alimentées en données",
        ],
      },
      {
        type: "p",
        text: "Chez Acquiz Agency, nous partons toujours de votre marge pour définir l'objectif de ROAS, puis nous construisons le plan d'action pour l'atteindre. Un audit gratuit permet de savoir où vous en êtes.",
      },
    ],
  },
  {
    slug: "meta-ads-ou-google-ads",
    title: "Meta Ads vs Google Ads : lequel choisir en 2027 ?",
    description:
      "Meta Ads vs Google Ads : comparatif des coûts, du ciblage et des formats pour choisir la plateforme adaptée à votre activité et à votre budget.",
    date: "2026-11-11",
    updated: "2026-12-22",
    readingMinutes: 7,
    image: {
      src: "/blog/photo-meta-ads-ou-google-ads.jpg",
      alt: "Loupe et smartphone affichant un fil d'annonces : Google Ads face à Meta Ads",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads"],
    relatedPosts: ["meta-ads-vs-google-ads-ecommerce", "budget-publicitaire-debuter-meta-google-ads", "performance-max-google-ads", "cout-agence-publicite-en-ligne"],
    faq: [
      {
        q: "Meta Ads ou Google Ads : lequel est le plus rentable ?",
        a: "Cela dépend de votre offre. Si vos clients cherchent déjà votre service sur Google, Google Ads est souvent le premier levier. Si votre produit se découvre visuellement, Meta Ads est généralement plus adapté. Seul un test chiffré permet de trancher.",
      },
      {
        q: "Peut-on utiliser Meta Ads et Google Ads en même temps ?",
        a: "Oui, les deux sont complémentaires : Meta fait découvrir votre offre, Google capte les personnes qui la recherchent ensuite. Avec un budget limité, commencez par une seule plateforme.",
      },
      {
        q: "Quel budget prévoir pour chaque plateforme ?",
        a: "Nous recommandons au minimum 1 000 € par mois et par plateforme pour que les algorithmes disposent d'assez de données.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Vous avez un budget publicitaire à investir et une seule question : Meta Ads ou Google Ads ? La réponse tient en une idée : Google capte une demande qui existe déjà, Meta crée l'envie chez des personnes qui ne cherchaient rien.",
      },
      {
        type: "img",
        src: "/blog/google-ads-vs-meta-ads.png",
        alt: "Comparatif Google Ads et Meta Ads : Google capte une intention d'achat auprès d'internautes qui cherchent activement, Meta crée la demande auprès d'utilisateurs qui font défiler leur fil.",
        caption: "Google Ads capte la demande existante, Meta Ads la crée.",
        width: 1200,
        height: 470,
      },
      { type: "h2", text: "Meta Ads vs Google Ads : le comparatif" },
      {
        type: "table",
        label: "Comparatif Meta Ads et Google Ads",
        headers: ["Critère", "Meta Ads", "Google Ads"],
        rows: [
          ["Logique", "Créer la demande", "Capter la demande"],
          ["Où", "Facebook, Instagram, Messenger", "Recherche, YouTube, Display, Gmail, Maps"],
          ["Ciblage", "Profil, centres d'intérêt, audiences similaires", "Mots-clés et intention de recherche, audiences"],
          ["Ce qui fait la différence", "La qualité des visuels et vidéos", "Les mots-clés, les annonces et la page d'arrivée"],
          ["Coût médian en France", "3,40 € pour 1 000 affichages", "0,58 € par clic"],
          ["Point fort", "Faire découvrir une offre", "Toucher un besoin déjà exprimé"],
          ["Limite", "Audience pas toujours prête à acheter", "Volume limité aux recherches existantes"],
        ],
        note: "Coûts médians : observatoire Talyco, juillet 2026. Les deux indicateurs ne se comparent pas directement (affichages d'un côté, clics de l'autre).",
      },
      { type: "h2", text: "Google Ads : capter une intention d'achat" },
      {
        type: "p",
        text: "Sur Google, l'internaute tape une requête : il a un besoin et le formule. Vos annonces apparaissent à ce moment précis. C'est un levier d'intention : le trafic est souvent plus qualifié, mais limité par le volume de recherches qui existent sur votre offre.",
      },
      { type: "h2", text: "Meta Ads : créer la demande" },
      {
        type: "p",
        text: "Sur Facebook et Instagram, les utilisateurs ne cherchent pas votre produit : ils font défiler leur fil. Votre publicité doit capter l'attention et donner envie. Le volume potentiel est plus vaste, mais le résultat repose davantage sur la qualité des créas et du message.",
      },
      { type: "h2", text: "Meta Ads est-il moins cher que Google Ads ?" },
      {
        type: "p",
        text: "Souvent au clic ou à l'affichage, mais ce n'est pas la bonne question. Un visiteur venu de Google cherchait déjà une solution, alors qu'un visiteur venu de Meta découvre votre offre. Un clic plus cher peut donc donner un client moins cher. Comparez le coût par lead ou par vente, rapporté à votre marge.",
      },
      { type: "h2", text: "Comment choisir entre Meta Ads et Google Ads ?" },
      {
        type: "ul",
        items: [
          "Vous vendez un service que les gens recherchent activement (artisan, avocat, logiciel, formation) : commencez par Google Search.",
          "Vous vendez un produit visuel, une offre d'impulsion ou une nouveauté que personne ne cherche encore (e-commerce D2C, mode, beauté, food) : commencez par Meta.",
          "Vous avez un catalogue de produits : Google Shopping et le catalogue Meta se complètent.",
          "Vous visez des décideurs B2B précis : LinkedIn Ads peut être plus adapté que les deux.",
        ],
      },
      { type: "h2", text: "Faut-il faire les deux ?" },
      {
        type: "p",
        text: "À terme, oui, car les deux plateformes sont complémentaires : Meta fait découvrir et alimente vos audiences de retargeting, Google capte ceux qui cherchent vraiment. Mais avec un budget limité, mieux vaut concentrer vos moyens sur une seule plateforme plutôt que de les disperser. Nous recommandons au minimum 1 000 € par mois et par plateforme pour que les algorithmes disposent d'assez de données.",
      },
      { type: "h2", text: "Ce qui compte avant de lancer" },
      {
        type: "ul",
        items: [
          "Un suivi fiable : Pixel et API de conversions côté Meta, suivi des conversions côté Google",
          "Une landing page cohérente avec l'annonce",
          "Un objectif chiffré basé sur votre marge, et non sur une moyenne du marché",
        ],
      },
      {
        type: "p",
        text: "Si vous hésitez, un audit gratuit permet de définir quelle plateforme prioriser selon votre activité, votre marge et votre budget.",
      },
      { type: "link", before: "Vous vendez en ligne ? Lisez ", anchor: "Meta Ads vs Google Ads en e-commerce", href: "/blog/meta-ads-vs-google-ads-ecommerce" },
    ],
  },
  {
    slug: "landing-page-7-elements-conversion",
    title: "Landing page : les 7 éléments qui font convertir",
    description:
      "Message clair, preuve sociale, formulaire court, vitesse : les 7 éléments d'une landing page qui transforme vos visiteurs en leads ou en clients.",
    date: "2026-11-11",
    readingMinutes: 4,
    image: {
      src: "/blog/photo-landing-page-7-elements-conversion.jpg",
      alt: "Maquette en papier d'une landing page avec son bouton d'action",
      width: 1200,
      height: 630,
    },
    relatedServices: ["landing-page-cro", "meta-ads"],
    relatedPosts: ["landing-page-ou-site-web-publicite", "publicites-facebook-ne-convertissent-pas"],
    content: [
      {
        type: "p",
        text: "Vous investissez en publicité pour envoyer du trafic vers une page. Si cette page ne convertit pas, vous payez pour des visites qui ne servent à rien. Voici les sept éléments qui font la différence entre une page qui convertit et une page qui laisse partir ses visiteurs.",
      },
      { type: "h2", text: "1. Un message en accord avec l'annonce" },
      {
        type: "p",
        text: "Le visiteur doit retrouver sur la page la promesse qui l'a fait cliquer. Si l'annonce parle d'un audit gratuit en 24h et que la page parle d'autre chose, il repart. C'est ce qu'on appelle la cohérence de message, ou message match.",
      },
      { type: "h2", text: "2. Une proposition de valeur claire en quelques secondes" },
      {
        type: "p",
        text: "Dès l'écran d'arrivée, le visiteur doit comprendre ce que vous proposez, pour qui, et pourquoi c'est intéressant. Un titre précis, un sous-titre qui le complète, et c'est tout.",
      },
      { type: "h2", text: "3. Un seul objectif, un seul appel à l'action" },
      {
        type: "p",
        text: "Chaque lien ou bouton supplémentaire disperse l'attention. Une landing page efficace n'a qu'un objectif (demander un devis, réserver un appel, s'inscrire) et répète le même appel à l'action tout au long de la page, sans menu de navigation vers le reste du site.",
      },
      { type: "h2", text: "4. Des preuves sociales vérifiables" },
      {
        type: "p",
        text: "Logos clients, avis, résultats chiffrés : la preuve sociale rassure. Elle ne fonctionne que si elle est réelle et vérifiable ; une preuve inventée détruit la confiance en un instant.",
      },
      { type: "h2", text: "5. Les objections traitées" },
      {
        type: "p",
        text: "Prix, engagement, délai, résultats : posez-vous les questions que se pose votre prospect avant de contacter une entreprise, et répondez-y directement sur la page, par exemple dans une section FAQ.",
      },
      { type: "h2", text: "6. Un formulaire aussi court que possible" },
      {
        type: "p",
        text: "Chaque champ supplémentaire réduit le taux de complétion. Ne demandez que ce dont vous avez besoin pour recontacter la personne. Le reste peut se qualifier lors de l'échange.",
      },
      { type: "h2", text: "7. Une page rapide et pensée pour mobile" },
      {
        type: "p",
        text: "Une grande partie du trafic publicitaire arrive sur mobile. Une page lente ou mal adaptée fait fuir les visiteurs avant même qu'ils aient lu votre titre. Compressez les images, limitez les scripts, et testez sur de vrais téléphones.",
      },
      { type: "h2", text: "Mesurer et tester pour progresser" },
      {
        type: "p",
        text: "Une landing page n'est jamais vraiment terminée. En suivant les événements (clics, soumissions de formulaire) et en testant des variantes de titre, de visuel ou de formulaire, vous améliorez progressivement le taux de conversion, ce qui réduit directement votre coût d'acquisition.",
      },
      {
        type: "p",
        text: "Chez Acquiz Agency, nous concevons des landing pages qui intègrent ces principes dès le départ. Votre page actuelle convertit-elle ? Nous pouvons l'analyser gratuitement.",
      },
    ],
  },
  {
    slug: "cout-agence-publicite-en-ligne",
    title: "Tarif publicité en ligne : combien ça coûte en 2027 ?",
    description:
      "Tarif et coût de la publicité en ligne en France : CPC, CPM, coût par lead, budget média et frais de gestion, avec des repères chiffrés.",
    date: "2026-11-17",
    updated: "2026-12-22",
    readingMinutes: 7,
    image: {
      src: "/blog/photo-cout-agence-publicite-en-ligne.jpg",
      alt: "Piles de pièces croissantes et étiquette de prix : le tarif de la publicité en ligne",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads"],
    relatedPosts: ["tarif-google-ads", "tarif-publicite-facebook-instagram", "budget-publicitaire-debuter-meta-google-ads", "agence-ou-freelance-publicite-en-ligne"],
    faq: [
      {
        q: "Quel est le tarif d'une publicité en ligne ?",
        a: "Il n'y a pas de tarif fixe : vous définissez un budget et payez au clic ou à l'affichage. En France, l'observatoire Talyco relève en 2026 un coût médian de 0,58 € par clic sur Google Ads et de 3,40 € pour 1 000 affichages sur Meta.",
      },
      {
        q: "Quel budget minimum pour faire de la publicité en ligne ?",
        a: "Techniquement, quelques euros par jour suffisent pour diffuser. Pour obtenir assez de données et juger la rentabilité, nous recommandons au minimum 1 000 € par mois et par plateforme.",
      },
      {
        q: "Qu'est-ce qui fait varier le coût de la publicité en ligne ?",
        a: "La concurrence dans votre secteur, le ciblage, la qualité de vos annonces et de votre page d'arrivée, la saison et l'objectif choisi.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Le tarif de la publicité en ligne n'est pas un prix fixe : sur Google, Meta ou Snapchat, vous fixez votre budget et vous payez selon les clics ou les affichages obtenus. Le coût total additionne ce budget média et, si vous déléguez, les frais de gestion. Voici des repères chiffrés pour estimer le vôtre.",
      },
      { type: "h2", text: "Tarif de la publicité en ligne : les repères en France" },
      {
        type: "table",
        label: "Coûts médians de la publicité en ligne en France",
        headers: ["Plateforme", "Indicateur", "Coût médian observé"],
        rows: [
          ["Meta Ads (Facebook, Instagram)", "Coût pour 1 000 affichages (CPM)", "3,40 €"],
          ["Google Ads, tous formats", "Coût par clic (CPC)", "0,58 €"],
          ["Google Ads, Réseau de Recherche", "Coût par clic (CPC)", "1,14 €"],
          ["Google Ads, tous formats", "Coût par lead (CPL)", "20 €"],
        ],
        note: "Source : observatoire Talyco, publié en juillet 2026 (environ 460 000 € de budgets d'annonceurs français sur 12 mois, comptes gérés par Talyco). Ces médianes sont des repères : votre secteur, votre ciblage et vos annonces peuvent donner des coûts très différents.",
      },
      { type: "h2", text: "CPC, CPM, CPL : comment se calcule le coût" },
      {
        type: "ul",
        items: [
          "CPC (coût par clic) : ce que vous payez quand un internaute clique. C'est la logique principale des annonces sur la Recherche Google.",
          "CPM (coût pour mille) : le prix de 1 000 affichages. C'est la base de la diffusion sur Meta et les réseaux sociaux.",
          "CPL ou CPA (coût par lead ou par acquisition) : ce que vous coûte réellement un contact ou une vente. C'est l'indicateur à comparer à votre marge.",
        ],
      },
      { type: "h2", text: "Que permet un budget de 1 000 € ?" },
      {
        type: "p",
        text: "Un calcul simple à partir des médianes ci-dessus : à 1,14 € le clic, 1 000 € sur la Recherche Google représentent environ 870 clics. À 3,40 € les 1 000 affichages, 1 000 € sur Meta représentent environ 290 000 affichages. Ce sont des ordres de grandeur, pas une promesse de résultat : ce qui compte ensuite, c'est la part de ces visiteurs qui devient cliente.",
      },
      { type: "h2", text: "Coût total : budget média et frais de gestion" },
      {
        type: "p",
        text: "Le budget média est payé directement à la plateforme (Google, Meta, TikTok, Snapchat). Les honoraires rémunèrent l'agence ou le freelance : stratégie, créas, pilotage, optimisation et reporting. Quand vous comparez des offres, séparez toujours ces deux lignes.",
      },
      { type: "h2", text: "Les trois modèles de tarification" },
      {
        type: "ul",
        items: [
          "Le forfait fixe mensuel : un montant constant, quel que soit votre budget média. Simple à budgétiser, mais il doit être cohérent avec le temps réellement passé sur votre compte.",
          "Le pourcentage du budget média : les honoraires évoluent avec vos dépenses publicitaires. L'agence est incitée à faire croître le budget, ce qui n'est pas toujours aligné avec votre rentabilité.",
          "Le modèle mixte : un fixe réduit complété d'une part variable, parfois liée à des objectifs de performance. Il aligne les intérêts, à condition que les objectifs soient mesurables et définis à l'avance.",
        ],
      },
      {
        type: "img",
        src: "/blog/modeles-tarification-agence.png",
        alt: "Schéma des trois modèles de tarification d'une agence : forfait fixe, pourcentage du budget média et modèle mixte, avec leurs avantages et leurs limites.",
        caption: "Forfait fixe, pourcentage du budget ou modèle mixte : avantages et limites.",
        width: 1200,
        height: 480,
      },
      { type: "h2", text: "Quels ordres de grandeur ?" },
      {
        type: "p",
        text: "Les tarifs publiés varient fortement d'une source à l'autre. À titre indicatif, on retrouve fréquemment sur le marché français :",
      },
      {
        type: "ul",
        items: [
          "Pour une agence : de l'ordre de 1 500 à 5 000 € par mois de gestion, parfois davantage pour des comptes complexes ou multi-plateformes.",
          "Pour une facturation au pourcentage : généralement entre 10 et 20 % du budget média.",
          "Pour un freelance : le plus souvent un tarif inférieur à celui d'une agence, sur un périmètre plus restreint.",
        ],
      },
      {
        type: "p",
        text: "Ces montants correspondent uniquement à la gestion : le budget média versé à Google ou à Meta s'y ajoute. Ce sont des repères issus de comparateurs d'agences et d'articles du secteur, pas la grille tarifaire d'Acquiz Agency : le coût réel dépend de votre périmètre, de votre budget et de vos objectifs.",
      },
      { type: "h2", text: "Ce qui fait varier le prix" },
      {
        type: "ul",
        items: [
          "Le nombre de plateformes pilotées (une seule ou plusieurs)",
          "Le budget média géré et la complexité du compte (catalogue produits, plusieurs pays, plusieurs offres)",
          "La production créative : visuels, vidéos, déclinaisons de formats",
          "La landing page : reprise de l'existante ou création d'une page dédiée",
          "Le niveau de suivi : fréquence des optimisations, reporting, réunions",
          "La mise en place et l'audit du tracking",
        ],
      },
      { type: "h2", text: "Les points à vérifier avant de signer" },
      {
        type: "ul",
        items: [
          "Que comprend exactement le tarif : création des visuels, landing page, reporting, appels de suivi ?",
          "Y a-t-il des frais de mise en place ou de gestion en plus des honoraires mensuels ?",
          "Quelle est la durée d'engagement et comment peut-on y mettre fin ?",
          "Le compte publicitaire et le pixel vous appartiennent-ils ? Vous devez rester propriétaire de vos données et de votre historique.",
          "Comment la performance est-elle mesurée et partagée : accès en lecture à vos comptes ou simple PDF mensuel ?",
        ],
      },
      { type: "h2", text: "Quel budget média prévoir ?" },
      {
        type: "p",
        text: "Les algorithmes ont besoin de données pour apprendre. Nous recommandons un minimum d'environ 1 000 € par mois et par plateforme pour obtenir des résultats exploitables. En dessous, les tests prennent trop de temps et les conclusions restent fragiles. Les honoraires doivent rester raisonnables au regard de ce budget : il n'a pas de sens de payer des honoraires supérieurs à l'argent que vous investissez en publicité.",
      },
      { type: "h2", text: "Comparer deux devis" },
      {
        type: "p",
        text: "Ne comparez pas seulement le prix : comparez le périmètre, la transparence et la manière dont l'agence raisonne sur votre rentabilité. Une agence qui vous parle de marge, de coût d'acquisition cible et de ROAS d'équilibre (voir notre article sur le calcul du ROAS) travaille pour votre résultat, pas seulement pour votre budget.",
      },
      {
        type: "p",
        text: "Pour obtenir une estimation adaptée à votre situation, demandez un audit gratuit : nous analysons votre activité, votre budget et vos objectifs, puis nous vous présentons un plan et un cadre tarifaire clairs.",
      },
      { type: "link", before: "Détail par plateforme : ", anchor: "tarif Google Ads", href: "/blog/tarif-google-ads" },
      { type: "link", before: "Et pour les réseaux sociaux : ", anchor: "tarif publicité Facebook et Instagram", href: "/blog/tarif-publicite-facebook-instagram" },
    ],
  },
  {
    slug: "agence-ou-freelance-publicite-en-ligne",
    title: "Agence ou freelance en publicité : comment choisir ?",
    description:
      "Freelance, agence ou expert indépendant : avantages, limites et questions à poser pour choisir qui pilotera vos campagnes Meta Ads et Google Ads.",
    date: "2026-11-17",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-agence-ou-freelance-publicite-en-ligne.jpg",
      alt: "Un bureau individuel face à une table d'équipe en miniature : freelance ou agence",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads", "landing-page-cro"],
    relatedPosts: ["cout-agence-publicite-en-ligne", "roas-calcul-objectif"],
    content: [
      {
        type: "p",
        text: "Confier ses campagnes publicitaires à un tiers est une décision structurante : de cette personne ou de cette équipe dépendent votre coût d'acquisition et, en pratique, votre croissance. Freelance ou agence ? Il n'existe pas de bonne réponse universelle, mais il existe des critères clairs pour décider.",
      },
      { type: "h2", text: "Le freelance : proximité et expertise ciblée" },
      {
        type: "ul",
        items: [
          "Avantages : un interlocuteur unique qui connaît votre compte en détail, une grande réactivité, des tarifs généralement plus lisibles.",
          "Limites : la capacité est limitée à une personne (absence, surcharge), et les compétences couvrent rarement tous les besoins, notamment la création vidéo ou le développement de pages.",
        ],
      },
      { type: "h2", text: "L'agence : une équipe et des process" },
      {
        type: "ul",
        items: [
          "Avantages : plusieurs profils complémentaires (média buying, création, tracking, développement), une continuité de service, des méthodes structurées.",
          "Limites : un coût souvent plus élevé, et parfois un interlocuteur commercial différent de la personne qui travaille réellement sur votre compte.",
        ],
      },
      { type: "h2", text: "Cinq critères pour décider" },
      {
        type: "ul",
        items: [
          "Votre budget média : en dessous de quelques milliers d'euros par mois, une structure lourde est rarement rentable.",
          "L'étendue de vos besoins : uniquement du pilotage de campagnes, ou aussi créas, landing page et tracking ?",
          "Votre niveau d'implication : souhaitez-vous un point direct avec la personne qui pilote ?",
          "La spécialisation : l'interlocuteur maîtrise-t-il la plateforme qui compte pour vous et votre secteur ?",
          "La transparence : accès à vos comptes, reporting clair, propriété des données.",
        ],
      },
      { type: "h2", text: "Les questions à poser à n'importe quel prestataire" },
      {
        type: "ul",
        items: [
          "Qui va concrètement travailler sur mon compte, et à quelle fréquence ?",
          "Comment mesurez-vous la performance, et sur quels indicateurs vous engagez-vous ?",
          "Pouvez-vous me montrer des cas concrets et des résultats chiffrés sur des activités proches de la mienne ?",
          "Les comptes publicitaires et le pixel seront-ils à mon nom ?",
          "Quelles sont les conditions de sortie ?",
        ],
      },
      { type: "h2", text: "Un modèle intermédiaire : l'expert indépendant" },
      {
        type: "p",
        text: "Entre le freelance isolé et l'agence de grande taille, certains experts indépendants travaillent en direct avec le client tout en s'appuyant sur un réseau de spécialistes pour la création et le développement. C'est le modèle que nous avons choisi chez Acquiz Agency : un interlocuteur unique, certifié par les principales régies publicitaires, avec la capacité de livrer créas et landing pages.",
      },
      {
        type: "p",
        text: "Quel que soit votre choix, exigez de la transparence et un objectif de rentabilité clair. Si vous voulez comparer, un audit gratuit vous donne un avis concret sur vos comptes, sans engagement.",
      },
    ],
  },
  {
    slug: "pixel-meta-api-conversions-tracking",
    title: "Pixel Meta et API de conversions : un tracking fiable",
    description:
      "Pixel, API de conversions, déduplication et consentement : les bases d'un suivi fiable pour que Meta optimise vos campagnes sur de vraies conversions.",
    date: "2026-11-17",
    readingMinutes: 6,
    image: {
      src: "/blog/photo-pixel-meta-api-conversions-tracking.jpg",
      alt: "Deux câbles réunis en une seule prise : Pixel Meta et API de conversions",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads", "landing-page-cro"],
    relatedPosts: ["publicites-facebook-ne-convertissent-pas", "roas-calcul-objectif"],
    content: [
      {
        type: "p",
        text: "Les algorithmes de Meta apprennent à partir des événements que vous leur envoyez : visites, leads, achats. Si ces données sont incomplètes ou fausses, l'optimisation se fait sur de mauvais signaux et votre coût d'acquisition grimpe. Le tracking n'est pas un détail technique : c'est la base de la performance.",
      },
      { type: "h2", text: "Le Pixel Meta : le suivi côté navigateur" },
      {
        type: "p",
        text: "Le Pixel est un code installé sur votre site. Il envoie à Meta les actions réalisées par les visiteurs depuis leur navigateur. Son point faible : il dépend du navigateur. Bloqueurs de publicité, restrictions sur les cookies et refus de consentement peuvent empêcher une partie des événements de remonter.",
      },
      { type: "h2", text: "L'API de conversions : le suivi côté serveur" },
      {
        type: "p",
        text: "L'API de conversions envoie les événements directement depuis votre serveur (ou un outil intermédiaire) vers Meta, sans passer par le navigateur du visiteur. Elle complète le Pixel et permet de récupérer des événements qui seraient autrement perdus. Meta recommande de combiner les deux.",
      },
      { type: "h2", text: "La déduplication : éviter de compter deux fois" },
      {
        type: "p",
        text: "Quand le Pixel et l'API envoient le même événement, Meta doit comprendre qu'il s'agit d'une seule conversion. Pour cela, chaque événement doit porter le même nom et le même identifiant d'événement (event_id) des deux côtés. Sans déduplication, vos conversions sont gonflées et vos chiffres ne sont plus fiables.",
      },
      {
        type: "img",
        src: "/blog/pixel-api-conversions-deduplication.png",
        alt: "Schéma du suivi Meta : le visiteur déclenche un événement envoyé à la fois par le Pixel Meta (navigateur) et par l'API de conversions (serveur), puis Meta les déduplique grâce à un event_id commun pour ne compter qu'une conversion.",
        caption: "Le Pixel et l'API envoient le même événement : la déduplication évite le double comptage.",
        width: 1200,
        height: 480,
      },
      { type: "h2", text: "Le consentement et le RGPD" },
      {
        type: "p",
        text: "En France, le suivi publicitaire nécessite le consentement de l'internaute. Votre bandeau de cookies doit être configuré pour que les balises Meta ne se déclenchent qu'après acceptation. Un suivi non conforme vous expose à un risque juridique, et un suivi trop restrictif prive vos campagnes de données : il faut trouver le bon réglage et le documenter.",
      },
      { type: "h2", text: "Les événements essentiels à suivre" },
      {
        type: "ul",
        items: [
          "Lead ou formulaire envoyé pour la génération de contacts",
          "ViewContent, AddToCart, InitiateCheckout et Purchase pour l'e-commerce, avec la valeur et la devise de la commande",
          "Contact ou clic sur le téléphone pour les activités qui reçoivent des appels",
        ],
      },
      { type: "h2", text: "Comment vérifier que tout fonctionne" },
      {
        type: "ul",
        items: [
          "Utilisez l'outil Test des événements dans le Gestionnaire d'événements de Meta pour vérifier que chaque action déclenche le bon événement.",
          "Contrôlez la qualité de correspondance des événements : plus vous transmettez de paramètres (e-mail, téléphone hachés), mieux Meta rattache l'événement à un utilisateur.",
          "Vérifiez que les événements Pixel et serveur sont bien dédupliqués.",
          "Comparez les conversions de Meta à celles de votre CRM ou de votre back-office : un écart important est un signal d'alerte.",
        ],
      },
      { type: "h2", text: "Les erreurs fréquentes" },
      {
        type: "ul",
        items: [
          "Un événement Lead déclenché à chaque chargement de la page de remerciement, y compris les rechargements",
          "Des événements d'achat sans valeur ni devise",
          "Un double comptage faute de déduplication",
          "Un bandeau de cookies qui bloque toutes les balises, ou aucune",
        ],
      },
      {
        type: "p",
        text: "Avant d'augmenter votre budget, assurez-vous que votre tracking est solide. C'est la première chose que nous contrôlons dans l'audit gratuit : état du Pixel, de l'API de conversions et des événements, avec les corrections à prioriser.",
      },
    ],
  },
  {
    slug: "publicites-facebook-ne-convertissent-pas",
    title: "Publicités Facebook qui ne convertissent pas : 7 causes",
    description:
      "Tracking, landing page, offre, créas, budget : les 7 causes les plus fréquentes d'une pub Facebook ou Instagram qui ne convertit pas, et les corriger.",
    date: "2026-11-24",
    readingMinutes: 6,
    image: {
      src: "/blog/photo-publicites-facebook-ne-convertissent-pas.jpg",
      alt: "Entonnoir percé laissant échapper des billes : les fuites d'un tunnel de conversion",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "landing-page-cro"],
    relatedPosts: [
      "pixel-meta-api-conversions-tracking",
      "landing-page-7-elements-conversion",
      "roas-calcul-objectif",
    ],
    content: [
      {
        type: "p",
        text: "Vous dépensez en publicité sur Facebook et Instagram, les clics arrivent, mais pas les contacts ni les ventes. Avant d'augmenter le budget ou de changer de plateforme, il faut identifier où se situe la fuite. Voici les sept causes les plus fréquentes, dans l'ordre où nous les vérifions.",
      },
      { type: "h2", text: "1. Un tracking défaillant" },
      {
        type: "p",
        text: "Si le Pixel ou l'API de conversions ne remontent pas correctement vos conversions, Meta optimise à l'aveugle et vos rapports sont faussés : vous pouvez avoir de bons résultats sans le savoir, ou croire que tout va bien alors que non. Vérifiez que chaque événement important (lead, achat) se déclenche une seule fois, avec sa valeur.",
      },
      { type: "h2", text: "2. Une landing page qui ne tient pas la promesse de l'annonce" },
      {
        type: "p",
        text: "L'annonce attire le clic, la page doit transformer. Un décalage de message, une page lente sur mobile, un formulaire trop long ou plusieurs appels à l'action concurrents font fuir les visiteurs. Le message, le visuel et l'offre doivent être reconnaissables d'une étape à l'autre.",
      },
      { type: "h2", text: "3. Une offre ou une proposition de valeur floue" },
      {
        type: "p",
        text: "Une publicité efficace dit clairement ce que le visiteur obtient, pour qui, et pourquoi maintenant. Si votre annonce pourrait être celle d'un concurrent, elle ne se démarque pas. Testez des angles différents : le problème résolu, le résultat obtenu, la preuve, l'objection levée.",
      },
      { type: "h2", text: "4. Des créas peu efficaces ou usées" },
      {
        type: "p",
        text: "Sur Meta, la créa est le premier levier de performance : c'est elle qui arrête le défilement du fil. Les mêmes visuels diffusés pendant des semaines finissent par lasser l'audience : la fréquence monte, et le coût par résultat aussi. Prévoyez un renouvellement régulier et testez plusieurs formats (vidéo, image, carrousel).",
      },
      { type: "h2", text: "5. Un budget dilué sur trop d'ensembles de publicités" },
      {
        type: "p",
        text: "Multiplier les audiences et les campagnes disperse le budget : chaque ensemble reçoit trop peu de données pour apprendre. Avec un budget modeste, mieux vaut peu de campagnes bien alimentées que beaucoup de petites.",
      },
      { type: "h2", text: "6. Des modifications trop fréquentes" },
      {
        type: "p",
        text: "Après un lancement ou un changement important, Meta passe par une phase d'apprentissage. D'après Meta, un ensemble de publicités en sort lorsqu'il obtient environ 50 événements d'optimisation en 7 jours. Modifier le budget, le ciblage ou les annonces à chaque consultation relance cette phase et empêche de tirer des conclusions.",
      },
      { type: "h2", text: "7. Un objectif d'optimisation inadapté" },
      {
        type: "p",
        text: "Si la campagne est optimisée pour les clics ou les vues de page, Meta cherche des personnes qui cliquent, pas des personnes qui achètent ou laissent leurs coordonnées. Choisissez l'événement le plus proche de votre objectif commercial (lead, achat), tant que vous avez assez de volume pour que l'algorithme apprenne.",
      },
      { type: "h2", text: "Dans quel ordre diagnostiquer ?" },
      {
        type: "p",
        text: "Commencez par ce qui est le plus fondamental et le moins coûteux à vérifier : le tracking, puis la cohérence entre l'annonce et la page, puis l'offre et les créas, et enfin la structure et les réglages. Corriger la structure d'un compte dont le tracking est faux ne sert à rien.",
      },
      {
        type: "img",
        src: "/blog/ordre-diagnostic-publicite.png",
        alt: "Schéma en cinq étapes pour diagnostiquer une publicité qui ne convertit pas : 1 tracking, 2 cohérence entre l'annonce et la page, 3 offre, 4 créas, 5 structure et réglages.",
        caption: "L'ordre dans lequel nous vérifions un compte qui ne convertit pas.",
        width: 1200,
        height: 360,
      },
      { type: "h2", text: "Et si le problème est ailleurs ?" },
      {
        type: "p",
        text: "Parfois, le problème n'est pas la publicité mais l'économie de l'offre : un prix ou une marge qui ne permettent pas d'acquérir un client de façon rentable. Comparez votre coût d'acquisition à votre marge avant de conclure que « ça ne marche pas ».",
      },
      {
        type: "p",
        text: "Pas sûr de l'endroit où votre compte perd de l'argent ? Notre audit gratuit passe en revue ces sept points et vous indique les priorités.",
      },
    ],
  },
  {
    slug: "budget-publicitaire-debuter-meta-google-ads",
    title: "Quel budget pub pour débuter sur Meta et Google Ads ?",
    description:
      "Comment fixer son budget publicitaire de départ : partir du coût d'acquisition cible, calculer un budget de test et savoir quand l'augmenter.",
    date: "2026-11-24",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-budget-publicitaire-debuter-meta-google-ads.jpg",
      alt: "Bocal de pièces et sablier : le budget de test d'une campagne",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads"],
    relatedPosts: [
      "roas-calcul-objectif",
      "cout-agence-publicite-en-ligne",
      "meta-ads-ou-google-ads",
    ],
    content: [
      {
        type: "p",
        text: "« Combien dois-je investir pour commencer ? » Il n'existe pas de somme magique : le bon budget est celui qui vous permet d'obtenir assez de résultats pour juger si une campagne est rentable. Voici une méthode pour le calculer plutôt que de le deviner.",
      },
      { type: "h2", text: "Partir de votre coût d'acquisition cible" },
      {
        type: "p",
        text: "Commencez par déterminer ce que vous pouvez payer pour acquérir un lead ou un client tout en restant rentable. Ce coût d'acquisition maximum découle de votre marge : c'est la même logique que pour le ROAS d'équilibre.",
      },
      { type: "h2", text: "Une formule simple pour un budget de test" },
      {
        type: "p",
        text: "Budget de test = coût d'acquisition cible × nombre de résultats nécessaires pour conclure.",
      },
      {
        type: "img",
        src: "/blog/formule-budget-test.png",
        alt: "Schéma de la formule du budget de test : coût d'acquisition cible multiplié par le nombre de résultats nécessaires. Exemple : 40 € par lead pour 30 leads donnent 1 200 € de budget de test.",
        caption: "Le budget de test, avec un exemple chiffré.",
        width: 1200,
        height: 430,
      },
      {
        type: "p",
        text: "Exemple : vous pouvez payer 40 € par lead et vous voulez en observer une trentaine avant de décider. Il faut alors prévoir environ 1 200 €, étalés sur plusieurs semaines. Le nombre de résultats nécessaire est un repère, pas une règle : plus il est élevé, plus la conclusion est fiable.",
      },
      { type: "h2", text: "Pourquoi un test trop court ne prouve rien" },
      {
        type: "p",
        text: "Les plateformes ont besoin de données pour optimiser. Avec une somme très faible sur quelques jours, vous obtenez quelques clics et peut-être un résultat : trop peu pour distinguer un coup de chance d'une vraie performance. Un test trop court mène souvent à abandonner un levier qui aurait fonctionné, ou à en croire un qui ne fonctionne pas.",
      },
      { type: "h2", text: "Concentrer plutôt que disperser" },
      {
        type: "p",
        text: "Avec un budget limité, lancez une seule plateforme, une ou deux campagnes et une offre claire. Notre repère habituel est d'au moins 1 000 € par mois et par plateforme pour disposer de données exploitables. Mieux vaut réussir sur un levier, puis étendre, que d'en lancer trois avec un budget insuffisant sur chacun.",
      },
      { type: "h2", text: "Budget quotidien ou budget total ?" },
      {
        type: "p",
        text: "Meta propose un budget quotidien ou un budget sur la durée de la campagne. Le budget quotidien convient à une diffusion continue, le budget total à une opération limitée dans le temps, comme une promotion ou un événement.",
      },
      { type: "h2", text: "Quand augmenter le budget ?" },
      {
        type: "ul",
        items: [
          "Votre coût d'acquisition reste sous votre seuil de rentabilité depuis plusieurs semaines",
          "Votre tracking est fiable et vérifié",
          "Plusieurs créas performent, et pas une seule",
          "Vous augmentez par paliers modérés (souvent autour de 20 %) plutôt que d'un seul coup, pour ne pas déstabiliser l'optimisation",
        ],
      },
      { type: "h2", text: "Et le budget de l'agence ou du freelance ?" },
      {
        type: "p",
        text: "Les honoraires de gestion s'ajoutent au budget média. Pour estimer l'ensemble de votre investissement, consultez notre article sur le coût d'une agence de publicité en ligne.",
      },
      {
        type: "p",
        text: "Pour un budget adapté à votre marge, à votre activité et à vos objectifs, demandez notre audit gratuit : nous vous indiquons par quelle plateforme commencer et avec quelle somme.",
      },
    ],
  },
  {
    slug: "landing-page-ou-site-web-publicite",
    title: "Landing page ou site web : où envoyer le trafic payant ?",
    description:
      "Landing page ou site web pour vos campagnes Google Ads et Meta Ads ? Les différences, ce que dit Google et quand envoyer le trafic vers votre site.",
    date: "2026-11-24",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-landing-page-ou-site-web-publicite.jpg",
      alt: "Un mur de petites portes face à une grande porte unique : site web ou landing page",
      width: 1200,
      height: 630,
    },
    relatedServices: ["landing-page-cro", "google-ads", "meta-ads"],
    relatedPosts: ["landing-page-7-elements-conversion", "meta-ads-ou-google-ads"],
    content: [
      {
        type: "p",
        text: "Votre site est soigné, mais vos campagnes Google Ads ou Meta Ads y envoient-elles les visiteurs au bon endroit ? Le choix de la page de destination influence directement le taux de conversion, donc le coût de chaque lead ou de chaque vente.",
      },
      { type: "h2", text: "Landing page et site web : la différence" },
      {
        type: "p",
        text: "Un site web présente l'ensemble de votre activité, avec une navigation large : accueil, offres, à propos, blog. Une landing page est une page conçue pour obtenir une seule action (demander un devis, s'inscrire, acheter), qui reprend le message de l'annonce avec le moins de distractions possible.",
      },
      {
        type: "img",
        src: "/blog/landing-page-vs-site-web.png",
        alt: "Comparatif entre un site web, qui présente toute l'activité avec une navigation large, et une landing page, qui vise une seule action avec un message identique à l'annonce.",
        caption: "Un site web présente votre activité, une landing page vise une action.",
        width: 1200,
        height: 470,
      },
      { type: "h2", text: "Pourquoi une page dédiée est souvent plus efficace" },
      {
        type: "ul",
        items: [
          "Le message reprend celui de l'annonce : le visiteur sait tout de suite qu'il est au bon endroit.",
          "Un seul objectif : pas de menu ni de liens qui détournent de l'action.",
          "La page peut être adaptée à une audience ou à un mot-clé précis.",
          "Vous mesurez plus facilement ce qui se passe sur la page et ce que vous pouvez améliorer.",
        ],
      },
      { type: "h2", text: "Ce que dit Google" },
      {
        type: "p",
        text: "Dans sa documentation, Google recommande de choisir une page de destination qui correspond étroitement au texte de l'annonce. L'expérience sur la page de destination fait aussi partie des facteurs du niveau de qualité d'un mot-clé, qui influence le coût et la position de vos annonces. Autre règle technique : le domaine de la page de destination doit correspondre à celui de l'URL affichée dans l'annonce.",
      },
      { type: "h2", text: "Quand envoyer le trafic vers votre site" },
      {
        type: "ul",
        items: [
          "Les campagnes sur votre nom de marque : les internautes vous connaissent déjà et cherchent votre site.",
          "L'e-commerce : les pages produit et catégorie jouent le rôle de pages de destination, à condition d'être claires et rapides.",
          "Les cas où la confiance se construit sur plusieurs pages (références, équipe, études de cas).",
        ],
      },
      { type: "h2", text: "À vérifier avant d'envoyer du trafic" },
      {
        type: "ul",
        items: [
          "Le titre de la page reprend la promesse de l'annonce",
          "Un seul appel à l'action principal",
          "Un chargement rapide sur mobile",
          "Un formulaire aussi court que possible",
          "Des preuves vérifiables (avis, chiffres, références)",
          "Le suivi des conversions en place",
        ],
      },
      {
        type: "p",
        text: "Chez Acquiz Agency, nous concevons et développons des landing pages dédiées à vos campagnes, pensées pour convertir. Votre page actuelle est-elle à la hauteur ? Nous pouvons l'analyser gratuitement.",
      },
    ],
  },
  {
    slug: "performance-max-google-ads",
    title: "Performance Max (PMax) : le guide Google Ads 2027",
    description:
      "Campagne Performance Max (PMax) Google Ads : fonctionnement, création, formats des visuels, pilotage, e-commerce, budget et pièges à éviter.",
    date: "2026-11-27",
    updated: "2026-12-22",
    readingMinutes: 9,
    image: {
      src: "/blog/photo-performance-max-google-ads.jpg",
      alt: "Sphère centrale reliée à plusieurs canaux : la campagne Performance Max",
      width: 1200,
      height: 630,
    },
    relatedServices: ["google-ads", "landing-page-cro"],
    relatedPosts: ["tarif-google-ads", "erreurs-google-ads-budget", "meta-ads-vs-google-ads-ecommerce"],
    faq: [
      {
        q: "Qu'est-ce qu'une campagne PMax ?",
        a: "PMax, pour Performance Max, est un type de campagne Google Ads basé sur vos objectifs de conversion, qui diffuse sur tout l'inventaire Google (YouTube, Display, Recherche, Discover, Gmail et Maps) depuis une seule campagne.",
      },
      {
        q: "Performance Max remplace-t-elle les campagnes Search ?",
        a: "Non. Les deux peuvent fonctionner en même temps : la campagne Search vous garde la main sur vos mots-clés, Performance Max élargit la diffusion aux autres canaux de Google.",
      },
      {
        q: "Peut-on exclure des mots-clés ou sa marque dans Performance Max ?",
        a: "Oui. Les mots clés à exclure et les exclusions de marques font partie des réglages de campagne proposés par Google.",
      },
      {
        q: "Faut-il obligatoirement des vidéos ?",
        a: "Google indique que des vidéos de plus de 10 secondes sont nécessaires. Si vous n'en fournissez pas, une vidéo peut être générée à partir de vos autres éléments. Mieux vaut fournir la vôtre.",
      },
      {
        q: "Au bout de combien de temps juger une campagne PMax ?",
        a: "Google conseille de vérifier l'efficacité des annonces au bout de 2 à 3 semaines et de laisser 1 à 2 semaines de stabilisation après une modification importante.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Performance Max, abrégée PMax, est la campagne Google Ads qui diffuse vos annonces sur tous les canaux de Google à partir d'une seule campagne, pilotée par vos objectifs de conversion. Puissante lorsqu'elle est bien alimentée, elle peut aussi dépenser sans que l'on sache où va le budget. Ce guide explique comment la créer, la nourrir et la piloter.",
      },
      { type: "h2", text: "Qu'est-ce qu'une campagne Performance Max (PMax) ?" },
      {
        type: "p",
        text: "Vous fixez un objectif et un budget, vous fournissez des textes, des images, des vidéos et un logo, et Google décide où et à qui les montrer : YouTube, Display, Réseau de Recherche, Discover, Gmail et Maps. L'algorithme assemble vos éléments pour créer des annonces adaptées à chaque emplacement.",
      },
      {
        type: "img",
        src: "/blog/performance-max-canaux.png",
        alt: "Schéma de Performance Max : une seule campagne, définie par un objectif, un budget et des éléments créatifs, diffuse sur la Recherche Google, YouTube, le Display, Discover, Gmail et Maps.",
        caption: "Une seule campagne Performance Max diffuse sur tous les canaux de Google.",
        width: 1200,
        height: 420,
      },
      { type: "h2", text: "Performance Max ou campagne Search : quelle différence ?" },
      {
        type: "table",
        label: "Différences entre Performance Max et campagne Search",
        headers: ["Critère", "Performance Max", "Campagne Search"],
        rows: [
          ["Canaux", "Tout l'inventaire Google", "Résultats de recherche"],
          ["Ciblage", "Automatisé, guidé par vos signaux", "Vos mots-clés"],
          ["Créations", "Textes, images et vidéos", "Annonces textuelles"],
          ["Contrôle", "Plus limité", "Plus précis"],
          ["Bon point de départ si", "Vos conversions sont bien suivies et nombreuses", "Vous lancez un compte ou un petit budget"],
        ],
      },
      { type: "h2", text: "Comment créer une campagne Performance Max" },
      {
        type: "ul",
        items: [
          "1. Mettre en place le suivi des conversions et le tester : c'est le signal que la campagne va optimiser.",
          "2. Choisir l'objectif (ventes ou leads), le budget quotidien et la stratégie d'enchères.",
          "3. Créer un groupe d'assets par offre ou par audience, avec ses textes, images et vidéos.",
          "4. Ajouter des signaux d'audience et des thèmes de recherche.",
          "5. Vérifier les réglages : extension de l'URL finale, exclusions de marques et mots clés à exclure.",
          "6. Lancer, puis laisser la campagne apprendre avant de la modifier.",
        ],
      },
      { type: "h2", text: "Visuels et textes Performance Max : formats à prévoir" },
      {
        type: "table",
        label: "Formats des éléments d'une campagne Performance Max",
        headers: ["Élément", "Format", "Quantité"],
        rows: [
          ["Titres", "30 caractères", "3 à 15"],
          ["Titres longs", "90 caractères", "1 à 5"],
          ["Descriptions", "90 caractères", "2 à 5"],
          ["Images paysage", "1,91:1, 1200 × 628 px", "4 recommandées"],
          ["Images carrées", "1:1, 1200 × 1200 px", "4 recommandées"],
          ["Images verticales", "4:5, 960 × 1200 px", "2 recommandées"],
          ["Logo", "1:1, 1200 × 1200 px", "au moins 1"],
          ["Vidéos", "16:9, 1:1 ou 9:16, 10 secondes minimum", "au moins 1 conseillée"],
        ],
        note: "Source : Aide Google Ads, consultée en décembre 2026. Les exigences évoluent : vérifiez-les dans votre compte.",
      },
      {
        type: "img",
        src: "/blog/performance-max-formats-visuels.png",
        alt: "Les trois formats d'images d'une campagne Performance Max : paysage 1,91:1 en 1200 × 628 pixels, carré 1:1 en 1200 × 1200 pixels et vertical 4:5 en 960 × 1200 pixels.",
        caption: "Les trois formats d'images à préparer pour vos visuels Performance Max.",
        width: 1200,
        height: 520,
      },
      { type: "h2", text: "Signaux d'audience et thèmes de recherche" },
      {
        type: "p",
        text: "Les signaux d'audience (listes de clients, visiteurs du site, centres d'intérêt) guident l'apprentissage de l'algorithme : ce sont des indications, pas des restrictions. Les thèmes de recherche lui indiquent les sujets sur lesquels vos clients cherchent ; Google leur donne la même priorité que les mots-clés en expression exacte et en requête large.",
      },
      { type: "h2", text: "Comment piloter Performance Max" },
      {
        type: "ul",
        items: [
          "Consulter le rapport « Performances des canaux » (dans Campagnes) pour voir ce que chaque canal dépense et rapporte.",
          "Lire les rapports par groupe d'assets et par élément, puis remplacer les plus faibles.",
          "Ajouter des mots clés à exclure et exclure votre marque si une campagne Search la couvre déjà.",
          "Contrôler les pages vers lesquelles le trafic est envoyé, en particulier si l'extension de l'URL finale est activée.",
          "Modifier peu à la fois, et laisser 1 à 2 semaines aux performances pour se stabiliser.",
        ],
      },
      { type: "h2", text: "Les pièges à connaître" },
      {
        type: "ul",
        items: [
          "La cannibalisation de votre marque : PMax peut capter des recherches sur votre nom, que vous auriez obtenues à moindre coût.",
          "Des conversions mal définies : si vous comptez de simples visites comme des conversions, la campagne en cherchera davantage.",
          "Des leads peu qualifiés : un coût par lead bas ne vaut rien si les contacts ne deviennent pas clients.",
          "Des visuels insuffisants : sans vos propres vidéos, le résultat généré automatiquement est souvent moins convaincant.",
        ],
      },
      { type: "h2", text: "Performance Max en e-commerce" },
      {
        type: "p",
        text: "Pour une boutique en ligne, Performance Max s'appuie sur votre flux produits Merchant Center pour afficher vos articles avec leur prix. La qualité du flux (titres, photos, prix, disponibilité) pèse autant que les réglages. Séparez si possible les produits à forte et à faible marge, pour fixer des objectifs de rentabilité différents.",
      },
      { type: "h2", text: "Performance Max pour une PME : quel budget ?" },
      {
        type: "p",
        text: "Google propose des budgets quotidiens conseillés lors de la création. De notre côté, nous recommandons au minimum 1 000 € par mois pour obtenir assez de données. À titre de repère, l'observatoire Talyco relevait en juillet 2026 un coût médian de 0,22 € par clic et de 8,30 € par lead sur Performance Max, chiffres à vérifier sur votre propre activité.",
      },
      {
        type: "p",
        text: "Avec un budget limité ou un compte sans historique, une campagne Search bien construite est souvent plus lisible. Performance Max vient ensuite pour élargir la diffusion.",
      },
      { type: "h2", text: "Confier vos campagnes Performance Max à une agence" },
      {
        type: "p",
        text: "Une agence Performance Max doit d'abord sécuriser le suivi des conversions, produire des visuels et des vidéos, puis montrer clairement ce que rapporte chaque canal. Vous utilisez déjà PMax sans savoir ce qu'elle vous rapporte ? Notre audit gratuit fait le point.",
      },
      { type: "link", before: "Découvrez notre accompagnement ", anchor: "Google Ads et Performance Max", href: "/services/google-ads" },
    ],
  },

  {
    slug: "erreurs-google-ads-budget",
    title: "Google Ads : 8 erreurs qui font exploser votre budget",
    description:
      "Suivi des conversions, réseau Display, ciblage géographique, termes de recherche : les 8 erreurs Google Ads les plus fréquentes et comment les corriger.",
    date: "2026-11-27",
    readingMinutes: 6,
    image: {
      src: "/blog/photo-erreurs-google-ads-budget.jpg",
      alt: "Seau percé d'où s'échappent des pièces : les erreurs qui coûtent du budget Google Ads",
      width: 1200,
      height: 630,
    },
    relatedServices: ["google-ads", "landing-page-cro"],
    relatedPosts: ["performance-max-google-ads", "landing-page-ou-site-web-publicite", "budget-publicitaire-debuter-meta-google-ads"],
    content: [
      {
        type: "p",
        text: "Google Ads peut être le levier le plus rentable de votre acquisition, ou un gouffre. La différence tient souvent à quelques réglages et à quelques habitudes. Voici les huit erreurs que nous rencontrons le plus souvent lors de nos audits.",
      },
      { type: "h2", text: "1. Lancer sans suivi des conversions" },
      {
        type: "p",
        text: "Sans conversions mesurées, impossible de savoir quels mots-clés rapportent, et les stratégies d'enchères automatiques n'ont rien sur quoi s'appuyer. Le suivi doit être en place et testé avant de dépenser le premier euro.",
      },
      { type: "h2", text: "2. Laisser le Réseau Display dans une campagne Search" },
      {
        type: "p",
        text: "À la création d'une campagne sur le Réseau de Recherche, l'option qui inclut le Réseau Display est souvent cochée par défaut. Vos annonces apparaissent alors aussi sur des sites partenaires, avec un trafic généralement moins qualifié. Pour une campagne Search, désactivez cette option et gérez le Display dans une campagne distincte si besoin.",
      },
      { type: "h2", text: "3. Un ciblage géographique trop large" },
      {
        type: "p",
        text: "Par défaut, Google peut diffuser vos annonces auprès des personnes situées dans votre zone, mais aussi de celles qui manifestent un intérêt pour cette zone. Pour une activité locale, l'option qui cible uniquement les personnes présentes ou se trouvant régulièrement dans la zone est souvent plus adaptée.",
      },
      { type: "h2", text: "4. Ne jamais regarder les termes de recherche" },
      {
        type: "p",
        text: "Les mots-clés que vous choisissez ne sont pas les requêtes que tapent les internautes. Le rapport sur les termes de recherche montre les recherches réelles qui ont déclenché vos annonces. Sans mots-clés négatifs, vous payez pour des recherches sans rapport avec votre offre : emploi, gratuit, tutoriel, concurrents…",
      },
      { type: "h2", text: "5. Des requêtes larges sans garde-fous" },
      {
        type: "p",
        text: "La requête large peut révéler de nouvelles opportunités, mais elle fonctionne mieux avec un suivi des conversions solide et des enchères automatiques. Sur un compte qui démarre sans données, elle peut disperser le budget sur des recherches peu pertinentes.",
      },
      { type: "h2", text: "6. Des annonces génériques et une seule page de destination" },
      {
        type: "p",
        text: "Les annonces responsives sur le Réseau de Recherche acceptent jusqu'à 15 titres et 4 descriptions : utilisez-les pour tester des messages différents. Et envoyez chaque groupe d'annonces vers la page la plus pertinente, plutôt que tout vers la page d'accueil.",
      },
      { type: "h2", text: "7. Oublier les éléments d'annonce" },
      {
        type: "p",
        text: "Liens annexes, accroches, extraits structurés, numéro d'appel : ces éléments (autrefois appelés extensions) agrandissent vos annonces et apportent des informations utiles. Ils sont gratuits à ajouter et peuvent améliorer votre taux de clic.",
      },
      { type: "h2", text: "8. Juger et modifier trop vite" },
      {
        type: "p",
        text: "Changer les enchères, les budgets ou les annonces tous les deux jours empêche d'obtenir des données fiables, surtout avec des enchères automatiques qui ont besoin d'une période d'apprentissage. Fixez-vous des règles de décision et laissez le temps aux tests.",
      },
      { type: "h2", text: "Par où commencer ?" },
      {
        type: "p",
        text: "Si vous ne deviez vérifier que trois points aujourd'hui : le suivi des conversions, les termes de recherche, et les paramètres de réseau et de ciblage géographique. Ce sont les fuites de budget les plus fréquentes et les plus simples à corriger.",
      },
      {
        type: "p",
        text: "Vous voulez savoir où votre compte perd de l'argent ? Notre audit gratuit passe en revue ces points et vous donne les corrections à prioriser.",
      },
      { type: "link", before: "Vous utilisez aussi les campagnes automatisées ? Lisez notre ", anchor: "guide Performance Max (PMax)", href: "/blog/performance-max-google-ads" },
    ],
  },
  {
    slug: "tiktok-ads-premiere-campagne",
    title: "TikTok Ads : comment réussir sa première campagne",
    description:
      "Suivi, objectif, créas natives, Spark Ads, ciblage : les étapes pour lancer une première campagne TikTok Ads rentable et les erreurs à éviter.",
    date: "2026-11-27",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-tiktok-ads-premiere-campagne.jpg",
      alt: "Smartphone sur trépied filmant un produit : tourner une vidéo TikTok Ads",
      width: 1200,
      height: 630,
    },
    relatedServices: ["tiktok-ads", "snap-ads"],
    relatedPosts: ["budget-publicitaire-debuter-meta-google-ads", "publicites-facebook-ne-convertissent-pas", "landing-page-7-elements-conversion"],
    content: [
      {
        type: "p",
        text: "TikTok n'est plus seulement le réseau des adolescents : c'est une plateforme publicitaire à part entière, capable de générer des ventes et des leads, à condition d'en respecter les codes. Voici les étapes pour lancer une première campagne dans de bonnes conditions.",
      },
      { type: "h2", text: "TikTok Ads est-il fait pour vous ?" },
      {
        type: "p",
        text: "TikTok fonctionne particulièrement bien pour les produits visuels, les offres grand public, l'e-commerce et les marques capables de produire régulièrement des vidéos. Si votre offre se démontre en quelques secondes, c'est un bon signe.",
      },
      { type: "h2", text: "1. Installer le suivi avant tout" },
      {
        type: "p",
        text: "Comme sur Meta, installez le Pixel TikTok et, idéalement, l'API Événements, le suivi côté serveur de TikTok. Vérifiez que les événements clés, comme l'achat ou le lead, remontent correctement avant de lancer la moindre campagne.",
      },
      { type: "h2", text: "2. Choisir le bon objectif" },
      {
        type: "p",
        text: "Choisissez l'objectif qui correspond à votre résultat commercial (ventes, leads) plutôt qu'un objectif de trafic ou de vues, qui attirera surtout des personnes qui regardent ou cliquent sans acheter.",
      },
      { type: "h2", text: "3. Penser la créa comme un contenu TikTok" },
      {
        type: "p",
        text: "Sur TikTok, une publicité qui ressemble à une publicité est vite ignorée. Les vidéos verticales tournées simplement, face caméra ou montrant le produit en situation, fonctionnent souvent mieux que des spots très produits.",
      },
      {
        type: "img",
        src: "/blog/structure-video-tiktok-ads.png",
        alt: "Schéma de la structure d'une vidéo TikTok Ads en quatre temps : une accroche dans les premières secondes, le problème de la cible, la solution montrée en action avec une preuve, puis un appel à l'action.",
        caption: "Accroche, problème, solution, appel à l'action : une structure simple et efficace.",
        width: 1200,
        height: 360,
      },
      {
        type: "p",
        text: "Les premières secondes sont décisives : elles doivent donner une raison de rester. Montrez ensuite le problème, la solution en action, et terminez par un appel à l'action clair.",
      },
      { type: "h2", text: "4. Tester plusieurs vidéos dès le départ" },
      {
        type: "p",
        text: "Lancez plusieurs créas avec des accroches différentes plutôt qu'une seule vidéo. L'algorithme identifiera celles qui retiennent l'attention. Sur TikTok, les créas s'usent vite : prévoyez de les renouveler régulièrement.",
      },
      { type: "h2", text: "5. Utiliser les Spark Ads" },
      {
        type: "p",
        text: "Les Spark Ads permettent de sponsoriser des publications organiques, les vôtres ou celles de créateurs avec leur accord. Elles conservent l'apparence d'un vrai contenu TikTok, avec le compte, les commentaires et les mentions J'aime.",
      },
      { type: "h2", text: "6. Laisser de la place à l'algorithme" },
      {
        type: "p",
        text: "Un ciblage trop restreint limite la capacité de TikTok à trouver vos acheteurs. Commencez souvent large, avec une bonne créa et un objectif de conversion, puis affinez selon les résultats. Vérifiez aussi les budgets minimums imposés par la plateforme au moment de créer votre campagne.",
      },
      { type: "h2", text: "Les erreurs fréquentes" },
      {
        type: "ul",
        items: [
          "Recycler une publicité Facebook ou un spot TV sans l'adapter au format et aux codes de TikTok",
          "Juger une campagne après deux jours",
          "Une seule créa pour toute la campagne",
          "Une landing page lente ou mal adaptée au mobile, alors que la quasi-totalité du trafic vient du smartphone",
        ],
      },
      {
        type: "p",
        text: "Vous voulez tester TikTok Ads sans partir de zéro ? Demandez notre audit gratuit : nous vous indiquons si la plateforme est adaptée à votre offre et comment démarrer.",
      },
    ],
  },
  {
    slug: "linkedin-ads-b2b-guide",
    title: "LinkedIn Ads en B2B : formats, ciblage et erreurs",
    description:
      "Formats, ciblage, stratégie en plusieurs étapes et suivi : le guide pour générer des leads B2B avec LinkedIn Ads et éviter les erreurs coûteuses.",
    date: "2026-11-27",
    readingMinutes: 6,
    image: {
      src: "/blog/photo-linkedin-ads-b2b-guide.jpg",
      alt: "Réseau de figurines reliées par des fils et mallette : le ciblage B2B sur LinkedIn",
      width: 1200,
      height: 630,
    },
    relatedServices: ["linkedin-ads", "landing-page-cro"],
    relatedPosts: ["landing-page-ou-site-web-publicite", "budget-publicitaire-debuter-meta-google-ads", "cout-agence-publicite-en-ligne"],
    content: [
      {
        type: "p",
        text: "LinkedIn est la seule grande plateforme publicitaire qui permet de cibler précisément selon le poste, l'entreprise ou le secteur. C'est un atout majeur en B2B, mais les clics y coûtent généralement plus cher qu'ailleurs : la rentabilité dépend de la valeur de vos clients et de la façon dont vous transformez vos leads.",
      },
      { type: "h2", text: "Les principaux formats" },
      {
        type: "ul",
        items: [
          "Sponsored Content : vos publications diffusées dans le fil d'actualité, en image, vidéo, carrousel ou document.",
          "Sponsored Messaging : des messages envoyés dans la messagerie LinkedIn.",
          "Lead Gen Forms : des formulaires natifs préremplis avec les informations du profil, sans quitter LinkedIn.",
          "Text Ads et Dynamic Ads : des formats plus discrets, affichés en marge du fil sur ordinateur.",
        ],
      },
      { type: "h2", text: "Un ciblage pensé pour le B2B" },
      {
        type: "p",
        text: "Vous pouvez cibler par intitulé de poste, fonction, niveau hiérarchique, secteur ou taille d'entreprise, et même importer une liste d'entreprises ou de contacts. Cette précision est la grande force de LinkedIn. Le piège : une audience trop étroite coûte cher et se sature vite.",
      },
      { type: "h2", text: "Une stratégie en plusieurs étapes" },
      {
        type: "p",
        text: "En B2B, peu de personnes demandent une démonstration après avoir vu une seule publicité. Une approche efficace consiste à proposer d'abord un contenu utile (guide, étude, webinar), puis à recibler les personnes qui s'y sont intéressées avec une offre plus engageante.",
      },
      {
        type: "img",
        src: "/blog/linkedin-ads-strategie-b2b.png",
        alt: "Schéma d'une stratégie LinkedIn Ads B2B en trois étapes : un contenu utile comme un guide ou un webinar, le reciblage des personnes engagées, puis une offre de démo, d'audit ou de rendez-vous, avec un suivi des leads jusqu'aux clients dans le CRM.",
        caption: "Contenu utile, reciblage, puis offre : la progression typique d'une campagne B2B.",
        width: 1200,
        height: 420,
      },
      { type: "h2", text: "Les erreurs à éviter" },
      {
        type: "ul",
        items: [
          "Pousser directement une demande de démo à une audience qui ne vous connaît pas",
          "Une audience trop étroite ou, à l'inverse, trop vague",
          "Laisser activées, sans les vérifier, les options d'extension d'audience ou de diffusion en dehors de LinkedIn",
          "Tarder à recontacter les leads issus des formulaires",
          "Juger uniquement sur le coût par lead, sans suivre la qualité des leads ni leur transformation en clients",
        ],
      },
      { type: "h2", text: "Suivre ce qui compte vraiment" },
      {
        type: "p",
        text: "Installez l'Insight Tag de LinkedIn, et si possible l'API de conversions de LinkedIn, pour mesurer les conversions sur votre site. Mais en B2B, le vrai indicateur se situe plus loin : combien de leads deviennent des rendez-vous, puis des clients. Reliez vos campagnes à votre CRM dès que possible.",
      },
      { type: "h2", text: "LinkedIn Ads est-il rentable ?" },
      {
        type: "p",
        text: "Oui, lorsque la valeur d'un client est élevée (services B2B, logiciels, prestations à forte valeur) et que vos équipes transforment efficacement les leads. Pour des paniers faibles, d'autres plateformes sont souvent plus adaptées.",
      },
      {
        type: "p",
        text: "Vous visez des décideurs B2B ? Notre audit gratuit vous aide à déterminer si LinkedIn Ads est le bon levier pour votre offre et comment le structurer.",
      },
    ],
  },
  {
    slug: "tarif-google-ads",
    title: "Tarif Google Ads : combien coûte un clic en 2027 ?",
    description:
      "Tarif Google Ads : coût par clic, coût par lead, budget quotidien et frais de gestion. Des repères chiffrés pour estimer votre campagne.",
    date: "2026-12-22",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-tarif-google-ads.jpg",
      alt: "Barre de recherche, loupe et pièce : le coût par clic sur Google Ads",
      width: 1200,
      height: 630,
    },
    relatedServices: ["google-ads", "landing-page-cro"],
    relatedPosts: ["cout-agence-publicite-en-ligne", "erreurs-google-ads-budget", "performance-max-google-ads"],
    faq: [
      {
        q: "Combien coûte un clic sur Google Ads ?",
        a: "Il n'y a pas de prix fixe, le clic est attribué aux enchères. L'observatoire Talyco relève en 2026 un coût par clic médian de 1,14 € sur le Réseau de Recherche en France, avec de forts écarts selon les secteurs.",
      },
      {
        q: "Y a-t-il un budget minimum sur Google Ads ?",
        a: "Google n'impose pas de budget minimum élevé : vous fixez un budget quotidien. Pour obtenir des résultats exploitables, nous recommandons au minimum 1 000 € par mois.",
      },
      {
        q: "Peut-on dépasser son budget quotidien ?",
        a: "Oui, certains jours Google peut dépenser jusqu'à deux fois le budget quotidien moyen, mais il ne facture pas plus de 30,4 fois ce budget sur un mois.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Le tarif Google Ads dépend de vous et de vos concurrents : vous fixez un budget, puis chaque clic est attribué aux enchères. Voici les repères à connaître pour estimer le coût d'une campagne avant de la lancer.",
      },
      { type: "h2", text: "Combien coûte un clic ou un lead sur Google Ads ?" },
      {
        type: "table",
        label: "Coûts médians Google Ads en France",
        headers: ["Type de diffusion", "Coût par clic", "Coût par lead"],
        rows: [
          ["Tous formats", "0,58 €", "20 €"],
          ["Réseau de Recherche", "1,14 €", "23,80 €"],
          ["Performance Max", "0,22 €", "8,30 €"],
        ],
        note: "Source : observatoire Talyco, juillet 2026 (médianes, annonceurs français dont Talyco gère les comptes). Un lead moins cher n'est pas forcément un meilleur lead : vérifiez combien deviennent clients.",
      },
      { type: "h2", text: "Ce qui fait monter ou baisser le prix du clic" },
      {
        type: "ul",
        items: [
          "La concurrence sur vos mots-clés : certains secteurs, comme la finance ou le juridique, sont bien plus chers que la moyenne.",
          "La qualité de vos annonces et de votre page d'arrivée, mesurée par le niveau de qualité.",
          "La zone géographique, les horaires et les appareils ciblés.",
          "La stratégie d'enchères et le type de correspondance des mots-clés.",
        ],
      },
      { type: "h2", text: "Comment estimer votre budget Google Ads" },
      {
        type: "p",
        text: "Partez du nombre de contacts voulus. Si vous visez 40 leads par mois avec un coût par lead de 25 €, il faut prévoir environ 1 000 € de budget média. Vérifiez ensuite que ce coût par lead reste rentable au vu de votre marge et de votre taux de transformation.",
      },
      {
        type: "p",
        text: "Le Planificateur de mots-clés, dans Google Ads, donne aussi des fourchettes d'enchères pour vos propres mots-clés : c'est le meilleur point de départ avant un test réel.",
      },
      { type: "h2", text: "Les frais de gestion en plus du budget" },
      {
        type: "p",
        text: "Le budget média est payé à Google. Si vous confiez le compte à une agence ou à un freelance, ses honoraires s'ajoutent.",
      },
      {
        type: "link",
        before: "Pour le détail des modèles de facturation, consultez notre guide : ",
        anchor: "tarif de la publicité en ligne",
        href: "/blog/cout-agence-publicite-en-ligne",
      },
    ],
  },
  {
    slug: "tarif-publicite-facebook-instagram",
    title: "Tarif publicité Facebook et Instagram en 2027",
    description:
      "Tarif d'une publicité Facebook et Instagram : CPM, coût par clic, prix selon l'emplacement et budget à prévoir pour vos campagnes Meta Ads.",
    date: "2026-12-22",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-tarif-publicite-facebook-instagram.jpg",
      alt: "Marteau de commissaire-priseur, cartes et pièces : les enchères publicitaires de Meta",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "landing-page-cro"],
    relatedPosts: ["cout-agence-publicite-en-ligne", "publicites-facebook-ne-convertissent-pas", "meta-ads-ou-google-ads"],
    faq: [
      {
        q: "Combien coûte une publicité sur Facebook ?",
        a: "Vous choisissez votre budget. L'observatoire Talyco relève en 2026 un coût médian de 3,40 € pour 1 000 affichages sur Meta en France.",
      },
      {
        q: "Instagram coûte-t-il plus cher que Facebook ?",
        a: "Dans les données de l'observatoire Talyco, le CPM médian est de 4,51 € sur Instagram contre 3,96 € sur Facebook. L'écart dépend surtout de l'emplacement et de l'audience.",
      },
      {
        q: "Faut-il payer pour booster une publication ?",
        a: "Le bouton « Booster » est payant lui aussi, avec moins d'options qu'une campagne créée dans le Gestionnaire de publicités. Pour vendre ou générer des leads, passez par le Gestionnaire.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Une publicité sur Facebook ou Instagram n'a pas de prix catalogue. Vous définissez un budget, Meta diffuse vos annonces aux enchères et vous payez le plus souvent à l'affichage. Voici les repères pour savoir à quoi vous attendre.",
      },
      { type: "h2", text: "Combien coûtent 1 000 affichages selon l'emplacement ?" },
      {
        type: "table",
        label: "CPM médian sur Meta en France selon l'emplacement",
        headers: ["Emplacement", "CPM (1 000 affichages)"],
        rows: [
          ["Reels", "environ 2,30 à 2,80 €"],
          ["Fil d'actualité", "environ 5,40 €"],
          ["Stories Instagram", "7,30 €"],
          ["Ensemble de Meta", "3,40 €"],
        ],
        note: "Source : observatoire Talyco, juillet 2026 (médianes sur des budgets d'annonceurs français dont Talyco gère les comptes). Votre ciblage et vos créas peuvent donner des coûts différents.",
      },
      { type: "h2", text: "Ce qui fait varier le tarif" },
      {
        type: "ul",
        items: [
          "L'audience : plus elle est étroite et disputée, plus l'affichage coûte cher.",
          "La saison : la concurrence monte fortement en fin d'année.",
          "La qualité des créas : une annonce qui retient l'attention obtient de meilleurs coûts.",
          "L'objectif choisi : optimiser pour des achats coûte plus cher à l'affichage que pour des vues, mais rapporte davantage.",
        ],
      },
      { type: "h2", text: "Quel budget prévoir pour Meta Ads ?" },
      {
        type: "p",
        text: "Meta a besoin de données pour optimiser : comptez environ 50 événements de conversion par semaine et par ensemble de publicités pour sortir de la phase d'apprentissage. Nous recommandons au minimum 1 000 € par mois de budget publicitaire.",
      },
      {
        type: "link",
        before: "Pour ajouter les frais de gestion à votre calcul, lisez notre guide : ",
        anchor: "tarif de la publicité en ligne",
        href: "/blog/cout-agence-publicite-en-ligne",
      },
    ],
  },
  {
    slug: "publicite-snapchat-guide",
    title: "Publicité Snapchat : comment lancer vos SnapAds",
    description:
      "Comment faire de la publicité sur Snapchat : compte, Snap Pixel, objectif, ciblage, format des visuels et budget pour lancer vos SnapAds.",
    date: "2026-12-22",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-publicite-snapchat-guide.jpg",
      alt: "Smartphone vertical, photos instantanées et objectif : les visuels d'une publicité Snapchat",
      width: 1200,
      height: 630,
    },
    relatedServices: ["snap-ads", "tiktok-ads"],
    relatedPosts: ["tiktok-ads-premiere-campagne", "budget-publicitaire-debuter-meta-google-ads", "cout-agence-publicite-en-ligne"],
    faq: [
      {
        q: "Comment faire une publicité sur Snapchat ?",
        a: "Créez un compte professionnel dans Snapchat Ads Manager, installez le Snap Pixel, choisissez un objectif, définissez l'audience et le budget, puis importez une image ou une vidéo verticale.",
      },
      {
        q: "Quel budget minimum pour une pub Snapchat ?",
        a: "Snapchat indique une dépense minimale de 5 $ par jour et recommande 20 à 50 $ par jour.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Faire de la publicité sur Snapchat se prépare en quelques étapes. Ce guide pratique vous montre comment lancer vos SnapAds proprement, de la création du compte à la première optimisation.",
      },
      { type: "h2", text: "1. Créer votre compte Snapchat Ads Manager" },
      {
        type: "p",
        text: "La publicité se gère depuis Snapchat Ads Manager, avec un compte professionnel rattaché à votre entreprise et un moyen de paiement. Un profil public permet de présenter votre marque.",
      },
      { type: "h2", text: "2. Installer le Snap Pixel" },
      {
        type: "p",
        text: "Le Snap Pixel mesure ce que font les visiteurs sur votre site : ajout au panier, achat, formulaire envoyé. Complétez-le si possible avec l'API de conversions, et testez les événements avant de dépenser.",
      },
      { type: "h2", text: "3. Choisir l'objectif et l'audience" },
      {
        type: "p",
        text: "Choisissez l'objectif qui correspond à votre résultat commercial. Pour l'audience, vous pouvez combiner âge, localisation et centres d'intérêt, utiliser des audiences similaires ou recibler vos visiteurs. Évitez de trop restreindre au départ.",
      },
      { type: "h2", text: "4. Préparer des visuels verticaux" },
      {
        type: "ul",
        items: [
          "Format vertical plein écran 9:16 (1080 × 1920 pixels)",
          "Une accroche visible dès les premières secondes",
          "Un message court, lisible sans le son",
          "Plusieurs variantes pour comparer les accroches",
        ],
      },
      { type: "h2", text: "5. Fixer le budget et optimiser" },
      {
        type: "p",
        text: "Snapchat indique une dépense minimale de 5 $ par jour et recommande 20 à 50 $ par jour. Laissez la campagne apprendre quelques jours, puis comparez le coût par résultat de chaque créa et renouvelez les plus faibles.",
      },
      {
        type: "link",
        before: "Vous préférez déléguer la mise en place et le suivi ? Découvrez notre accompagnement ",
        anchor: "Snap Ads",
        href: "/services/snap-ads",
      },
    ],
  },
  {
    slug: "meta-ads-vs-google-ads-ecommerce",
    title: "Meta Ads vs Google Ads en e-commerce : que choisir ?",
    description:
      "E-commerce : Meta Ads ou Google Ads ? Comparez selon votre produit, votre marge et votre catalogue, avec le calcul du ROAS d'équilibre.",
    date: "2026-12-22",
    readingMinutes: 5,
    image: {
      src: "/blog/photo-meta-ads-vs-google-ads-ecommerce.jpg",
      alt: "Chariot miniature rempli de colis : la publicité pour un site e-commerce",
      width: 1200,
      height: 630,
    },
    relatedServices: ["meta-ads", "google-ads"],
    relatedPosts: ["meta-ads-ou-google-ads", "roas-calcul-objectif", "performance-max-google-ads"],
    faq: [
      {
        q: "Quelle plateforme choisir pour lancer une boutique en ligne ?",
        a: "Si votre produit est déjà recherché sur Google, commencez par Shopping. S'il est nouveau ou se vend sur un coup de cœur, commencez par Meta.",
      },
      {
        q: "Quel ROAS faut-il pour être rentable en e-commerce ?",
        a: "Le ROAS d'équilibre est égal à 1 divisé par votre taux de marge avant publicité. Avec 40 % de marge, il faut au moins un ROAS de 2,5.",
      },
    ],
    content: [
      {
        type: "p",
        text: "Pour une boutique en ligne, la question Meta Ads ou Google Ads se tranche avec trois éléments : ce que vos clients cherchent, à quoi ressemble votre produit et la marge que vous dégagez sur chaque vente.",
      },
      { type: "h2", text: "Quelle plateforme selon votre situation ?" },
      {
        type: "table",
        label: "Choisir entre Meta Ads et Google Ads en e-commerce",
        headers: ["Votre situation", "Levier à tester en premier"],
        rows: [
          ["Produit déjà recherché par son nom ou sa catégorie", "Google Shopping"],
          ["Produit nouveau ou achat coup de cœur", "Meta Ads"],
          ["Catalogue large avec un flux produits propre", "Performance Max et Shopping"],
          ["Produit très visuel (mode, beauté, décoration)", "Meta Ads"],
          ["Relance des visiteurs qui n'ont pas acheté", "Annonces catalogue sur Meta"],
        ],
      },
      { type: "h2", text: "Google Ads pour l'e-commerce" },
      {
        type: "p",
        text: "Les annonces Shopping affichent la photo, le prix et le nom de la boutique au moment de la recherche. Elles s'appuient sur votre flux produits dans Merchant Center : des titres précis et des prix à jour comptent autant que les enchères.",
      },
      { type: "h2", text: "Meta Ads pour l'e-commerce" },
      {
        type: "p",
        text: "Sur Facebook et Instagram, la créa fait le travail : vidéos de démonstration, avis clients, mise en situation. Les annonces catalogue montrent ensuite les produits consultés aux visiteurs qui n'ont pas commandé.",
      },
      { type: "h2", text: "Vérifier la rentabilité avant d'augmenter le budget" },
      {
        type: "p",
        text: "Calculez votre ROAS d'équilibre : 1 divisé par votre taux de marge avant publicité. Avec 40 % de marge, il est de 2,5. En dessous, chaque vente issue de la publicité vous coûte de l'argent, quelle que soit la plateforme.",
      },
      {
        type: "link",
        before: "Pour le comparatif complet, hors e-commerce aussi, lisez ",
        anchor: "Meta Ads vs Google Ads",
        href: "/blog/meta-ads-ou-google-ads",
      },
      { type: "link", before: "Pour aller plus loin sur la campagne tout-en-un de Google : ", anchor: "guide Performance Max (PMax)", href: "/blog/performance-max-google-ads" },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
