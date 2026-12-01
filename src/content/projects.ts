/**
 * Réalisations affichées sur le site.
 *
 * Ajouter un projet = ajouter un objet dans `projects`.
 * - Les images vont dans `public/projects/<slug>/` (cover.jpg, 01.jpg, 02.jpg…).
 * - `featured: true` le fait apparaître sur la page d'accueil.
 * - `placeholder: true` affiche le badge « Emplacement de démonstration ».
 *   Supprimer les emplacements dès que de vrais projets sont renseignés.
 */

export const categories = [
  { id: "site", label: "Sites internet" },
  { id: "web-app", label: "Applications web" },
  { id: "mobile", label: "Applications mobiles" },
  { id: "perso", label: "Projets personnels" },
  { id: "lab", label: "Expérimentations" },
  { id: "demo", label: "Démos" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Project = {
  slug: string;
  name: string;
  category: CategoryId;
  /** Une phrase, affichée sur la carte. */
  summary: string;
  /** Paragraphes de la page projet. */
  description: string[];
  /** Chemin d'image dans /public, ex. "/projects/mon-projet/cover.jpg". Vide = visuel généré. */
  cover?: string;
  screenshots?: { src: string; alt: string }[];
  stack: string[];
  url?: string;
  repo?: string;
  year?: string;
  role?: string;
  featured?: boolean;
  placeholder?: boolean;
  /** Site de démonstration pour une entreprise fictive. */
  demo?: boolean;
  /** Le besoin de départ, en une phrase (accueil). */
  need?: string;
  /** Ce que j'ai fait moi, en une phrase (accueil). */
  did?: string;
  /** Captures mobiles, affichées en format téléphone. */
  mobileShots?: { src: string; alt: string }[];
  /** Teinte (0-360) du visuel généré quand il n'y a pas d'image. */
  hue?: number;
  /**
   * Direction artistique d'une démo. Chaque démo est un « template » au style
   * volontairement opposé aux autres (typo, grille, palette, ton).
   */
  template?: {
    number: string;
    style: string;
    /** Couleurs principales, affichées en pastilles sur la carte. */
    palette: string[];
    fonts: string;
    /** Cadrage de la capture sur les cartes (object-position CSS). */
    focus?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "agendsup",
    name: "AgendSup",
    category: "web-app",
    need: "Que les délégués publient les devoirs et que toute la promo les retrouve au même endroit, avec des séances de révision entre étudiants.",
    did: "Projet d'équipe à l'IUT. J'ai fait l'identité visuelle, la mascotte AgendBoy, la navigation et une bonne partie des écrans.",
    summary: "L'agenda partagé d'une promo, avec un rôle pour chacun.",
    description: [
      "Une application web pour que les délégués publient les devoirs, que les étudiants les consultent et que ceux qui maîtrisent une matière proposent des séances de révision.",
      "Chaque compte a un rôle et des droits différents (étudiant, délégué, ressource). On rejoint sa classe virtuelle avec un code, on retrouve les devoirs dans un agenda, on planifie des révisions et on échange par messagerie.",
      "C'est un projet mené à plusieurs à l'IUT de Bayonne. Je me suis occupé de l'identité visuelle de toutes les pages, de la mascotte AgendBoy, de la navigation et d'une bonne partie des écrans, dont la modale profil, la récupération de mot de passe et l'accès aux classes par code.",
    ],
    cover: "/projects/agendsup/04c-agenda-detail-devoir.webp",
    screenshots: [
      { src: "/projects/agendsup/04-agenda-semaine.webp", alt: "La semaine d'une classe dans l'agenda, avec les devoirs placés par créneau" },
      { src: "/projects/agendsup/03-accueil-connecte.webp", alt: "L'accueil une fois connecté, avec la mascotte AgendBoy" },
      { src: "/projects/agendsup/05-liste-devoirs.webp", alt: "La liste des devoirs vue par un délégué" },
      { src: "/projects/agendsup/06-creer-devoir.webp", alt: "Le formulaire de création d'un devoir" },
      { src: "/projects/agendsup/07-profil-mascotte.webp", alt: "La modale profil et le choix de la mascotte" },
      { src: "/projects/agendsup/08-creer-classe-mascottes.webp", alt: "La création d'une classe virtuelle" },
    ],
    stack: ["PHP", "Twig", "MySQL", "Bootstrap", "FullCalendar", "Composer"],
    year: "2025-2026",
    role: "Design et développement front, projet d'équipe",
    featured: true,
    hue: 18,
  },
  {
    slug: "odo40",
    name: "ODO40",
    category: "site",
    need: "Une association landaise qui voulait faire connaître les libellules et recueillir les observations du public.",
    did: "Le site livré en 2023, puis repris de zéro en 2026 avec des illustrations dessinées pour l'occasion.",
    summary: "Le site d'une association landaise qui protégeait les libellules.",
    description: [
      "ODO40, ou ODO des Landes, était une association de protection des libellules et des demoiselles. Je lui ai livré son site en 2023. L'association a depuis fermé ses portes, et je le montre ici avec l'accord de sa fondatrice.",
      "En 2026 je l'ai entièrement repensé. L'accueil s'ouvre maintenant sur une scène d'étang dessinée en SVG. Plus loin, on apprend à reconnaître une libellule d'une demoiselle en parcourant huit fiches espèces qu'on filtre en un clic.",
      "Il y a aussi une page pour passer à l'action et un formulaire d'observation, laissé en démonstration puisque plus personne ne reçoit les signalements. Toutes les illustrations ont été dessinées pour le site.",
    ],
    cover: "/projects/odo40/accueil.webp",
    screenshots: [
      { src: "/projects/odo40/especes.webp", alt: "Les fiches espèces, avec leur période de vol" },
      { src: "/projects/odo40/libellules.webp", alt: "La page qui explique la différence entre libellule et demoiselle" },
      { src: "/projects/odo40/fiche.webp", alt: "La fiche de l'Anax empereur" },
      { src: "/projects/odo40/agir.webp", alt: "La page Agir, avec les conseils pour créer une mare" },
      { src: "/projects/odo40/signaler.webp", alt: "Le formulaire d'observation, laissé en démonstration" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
    url: "https://odo-40.vercel.app/",
    year: "2023, repensé en 2026",
    role: "Conception et développement",
    featured: true,
    hue: 150,
  },
  {
    slug: "greenfrigo",
    name: "GreenFrigo",
    category: "mobile",
    summary: "Une appli Android pour gâcher moins de nourriture, seul ou en colocation.",
    need: "Arrêter de jeter des produits oubliés au fond du frigo ou du placard, surtout quand on vit à plusieurs.",
    did: "J'ai conçu et développé l'application, des écrans jusqu'au scan des produits.",
    description: [
      "GreenFrigo part d'un constat tout bête. On jette souvent des produits simplement parce qu'on les a oubliés au fond du frigo.",
      "On ajoute ses courses en scannant le code-barres ou en cherchant le produit, et l'appli suit les dates. Elle prévient quand quelque chose doit être mangé dans les jours qui viennent. Le frigo peut se partager, ce qui change tout en coloc.",
      "Pour faire le tri, on passe les produits un par un et on dit s'ils ont été mangés, gardés ou jetés. Chaque mois, l'appli fait le bilan de ce qui a été sauvé et de ce qui est parti à la poubelle.",
      "Les chiffres visibles sur les captures viennent de mes propres tests.",
    ],
    cover: "/projects/greenfrigo/cover.webp",
    mobileShots: [
      { src: "/projects/greenfrigo/frigo.webp", alt: "Le frigo partagé d'une coloc, avec les produits à consommer en premier" },
      { src: "/projects/greenfrigo/courses.webp", alt: "L'écran Courses, avec la recherche et le scan des produits" },
      { src: "/projects/greenfrigo/trier.webp", alt: "Le tri du frigo, produit par produit, entre jeté, gardé et mangé" },
      { src: "/projects/greenfrigo/analyse.webp", alt: "Le bilan anti-gaspi du mois" },
      { src: "/projects/greenfrigo/analyse-detail.webp", alt: "Le détail des pertes par emplacement et par famille de produits" },
    ],
    stack: [],
    role: "Conception et développement",
    featured: true,
  },
  {
    slug: "itsaslur-plomberie",
    name: "Itsaslur Plomberie",
    category: "demo",
    demo: true,
    summary: "Un site brutaliste, façon panneau de chantier, pour un plombier de la côte basque.",
    description: [
      "Itsaslur Plomberie n'existe pas. J'ai inventé cette entreprise pour montrer à un artisan ce que je peux lui faire, avec un vrai contenu de plombier plutôt qu'un faux texte en latin.",
      "Pour le style, j'ai pensé à la signalétique de chantier : jaune de balisage et noir, aucun arrondi, des filets épais, une typographie très large en capitales. On comprend en deux secondes qui c'est, où il intervient et quel numéro appeler.",
      "Sur un site d'artisan, presque tout se joue au téléphone. Il y a donc une barre fixe en bas de l'écran pour appeler ou demander un devis, et une page Urgence avec les bons gestes quand l'eau coule encore.",
      "Pour Google, chaque commune a sa page avec son propre texte, de Bayonne à Biarritz. Le devis se remplit en trois étapes et arrive déjà prérempli quand on vient d'une page service. En démo, il n'envoie rien.",
      "Pas de faux avis non plus. J'ai laissé la place pour les avis Google du futur client.",
    ],
    cover: "/projects/itsaslur/accueil.webp",
    screenshots: [
      { src: "/projects/itsaslur/urgence.webp", alt: "La page Urgence, avec les bons gestes en cas de fuite" },
      { src: "/projects/itsaslur/service-chauffe-eau.webp", alt: "La page du service chauffe-eau" },
      { src: "/projects/itsaslur/ville-bayonne.webp", alt: "La page dédiée à Bayonne" },
      { src: "/projects/itsaslur/devis.webp", alt: "Le formulaire de devis en trois étapes" },
      { src: "/projects/itsaslur/a-propos.webp", alt: "La page de présentation de l'entreprise" },
    ],
    mobileShots: [
      { src: "/projects/itsaslur/mobile-accueil.webp", alt: "L'accueil sur téléphone, avec la barre Appeler et Devis" },
      { src: "/projects/itsaslur/mobile-urgence.webp", alt: "La page Urgence sur téléphone" },
      { src: "/projects/itsaslur/mobile-devis.webp", alt: "Le devis sur téléphone" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
    url: "https://demo-itsaslur.vercel.app/",
    year: "2026",
    role: "Conception et développement, projet perso",
    featured: true,
    template: { number: "01", style: "Brutaliste", palette: ["#ffd400", "#0b0b0b", "#efede6", "#ff4b12"], fonts: "Archivo Expanded, IBM Plex Mono" },
  },
  {
    slug: "hegoaize-surf",
    name: "Hegoaize Surf Eskola",
    category: "demo",
    demo: true,
    summary: "Un site sombre et immersif, avec réservation, pour une école de surf à Anglet.",
    description: [
      "Hegoaize, c'est le vent du sud en basque. C'est aussi une école de surf qui n'existe pas, que j'ai imaginée sur les plages de la Chambre d'Amour pour montrer ce qu'un site avec réservation peut faire.",
      "Le site se vit comme une session à l'aube : fond bleu nuit, une seule lueur orangée pour les actions, une typographie très fine et très grande, des sections plein écran. Le menu s'ouvre comme un rideau, sur ordinateur comme sur téléphone.",
      "On réserve en quatre étapes et le prix se met à jour au fil des choix. Les horaires des cours bougent chaque jour avec la marée. En démo la marée est simulée, sur un vrai site je brancherais l'annuaire des marées.",
      "Pour ceux qui hésitent, quelques questions suffisent pour savoir quel cours choisir. La carte des plages est dessinée en SVG, sans Google Maps et sans cookie.",
    ],
    cover: "/projects/hegoaize/accueil.webp",
    screenshots: [
      { src: "/projects/hegoaize/reserver.webp", alt: "La réservation d'un cours" },
      { src: "/projects/hegoaize/cours.webp", alt: "Les formules de cours et de stages" },
      { src: "/projects/hegoaize/stage-5-jours.webp", alt: "La page du stage de cinq jours" },
      { src: "/projects/hegoaize/le-spot.webp", alt: "La page sur le spot et les plages" },
    ],
    mobileShots: [
      { src: "/projects/hegoaize/mobile-accueil.webp", alt: "L'accueil sur téléphone" },
      { src: "/projects/hegoaize/mobile-reserver.webp", alt: "La réservation sur téléphone" },
      { src: "/projects/hegoaize/mobile-cours.webp", alt: "Les cours sur téléphone" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
    url: "https://demo-hegoaize.vercel.app/",
    year: "2026",
    role: "Conception et développement, projet perso",
    featured: true,
    template: { number: "02", style: "Sombre immersif", palette: ["#061418", "#ff8f5e", "#74d6e2", "#e9f1ee"], fonts: "Outfit, de 100 à 400", focus: "left top" },
  },
  {
    slug: "ardoa",
    name: "Ardoa",
    category: "demo",
    demo: true,
    summary: "Un site éditorial, façon magazine, pour une cave à manger à Biarritz.",
    description: [
      "Ardoa, c'est le vin en basque. C'est aussi une cave à manger qui n'existe pas, que j'ai imaginée à deux rues des Halles de Biarritz. La carte, les vins et les prix sont inventés.",
      "Ici, j'ai voulu l'inverse de mes autres démos : un site qui se feuillette comme un magazine. Le nom en grand titre de journal, un sommaire numéroté, une citation en pleine page, des lettrines, un éditorial en deux colonnes et une carte présentée avec des points de conduite, comme sur une ardoise.",
      "Pas de cartes, pas d'ombres, pas de boutons pleins. Une grande didone pour les titres, un texte courant en serif, des filets et de la marge. La réservation se fait en ligne en une page. En démo, elle n'envoie rien.",
    ],
    cover: "/projects/ardoa/accueil.webp",
    screenshots: [
      { src: "/projects/ardoa/carte.webp", alt: "La carte, présentée par rubriques avec des points de conduite" },
      { src: "/projects/ardoa/cave.webp", alt: "La cave, en trois colonnes, avec les prix au verre et à la bouteille" },
      { src: "/projects/ardoa/reserver.webp", alt: "La réservation d'une table" },
    ],
    mobileShots: [
      { src: "/projects/ardoa/mobile-accueil.webp", alt: "La une sur téléphone" },
      { src: "/projects/ardoa/mobile-carte.webp", alt: "La carte sur téléphone" },
      { src: "/projects/ardoa/mobile-reserver.webp", alt: "La réservation sur téléphone" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://demo-ardoa.vercel.app/",
    year: "2026",
    role: "Conception et développement, projet perso",
    featured: true,
    template: { number: "03", style: "Éditorial", palette: ["#f3ede2", "#1d1916", "#7d1d2c"], fonts: "Bodoni Moda, Source Serif 4" },
  },
  {
    slug: "habia",
    name: "Habia",
    category: "demo",
    demo: true,
    summary: "Un site institutionnel, clair et accessible, pour une association médico-sociale à Bayonne.",
    description: [
      "Habia, c'est le nid en basque. C'est aussi une association d'accompagnement de personnes en situation de handicap et de leurs proches qui n'existe pas. Les services, l'agenda et les récits sont inventés, et aucune photo ne montre une personne accompagnée.",
      "Une association parle à beaucoup de monde à la fois : la personne concernée, sa famille, les professionnels qui l'orientent, les bénévoles. Dès l'accueil, chacun choisit par où commencer. Pour les accompagnements, on part de sa situation et non de l'organigramme : on choisit la phrase qui nous ressemble.",
      "L'accessibilité guide toute la conception. Une police dessinée pour les personnes malvoyantes, des contrastes élevés, des liens toujours soulignés, une navigation complète au clavier. Un panneau de confort de lecture règle la taille du texte, le contraste et l'espacement, et chaque page principale a son résumé facile à lire. L'audit automatique ne relève aucune erreur.",
      "La demande d'aide tient sur une seule page, avec des questions simples, des adaptations proposées et les numéros d'urgence à côté. En démo, elle n'envoie rien.",
    ],
    cover: "/projects/habia/accueil.webp",
    screenshots: [
      { src: "/projects/habia/accompagnements.webp", alt: "Les accompagnements, à choisir selon sa situation" },
      { src: "/projects/habia/atelier.webp", alt: "La fiche pratique des ateliers adaptés" },
      { src: "/projects/habia/agenda.webp", alt: "L'agenda filtrable, avec l'accessibilité de chaque lieu" },
      { src: "/projects/habia/demande.webp", alt: "La demande d'aide sur une seule page" },
    ],
    mobileShots: [
      { src: "/projects/habia/mobile-accueil.webp", alt: "L'accueil sur téléphone" },
      { src: "/projects/habia/mobile-accompagnements.webp", alt: "Les accompagnements sur téléphone" },
      { src: "/projects/habia/mobile-demande.webp", alt: "La demande d'aide sur téléphone" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod"],
    url: "https://institutionnel-habia.vercel.app/",
    year: "2026",
    role: "Conception et développement, projet perso",
    featured: true,
    template: { number: "04", style: "Institutionnel", palette: ["#ffffff", "#13302a", "#2a3a9e", "#e2ecf4"], fonts: "Bricolage Grotesque, Atkinson Hyperlegible Next" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured).slice(0, 6);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
