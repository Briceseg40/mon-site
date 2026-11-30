/** Pages locales « Création de site internet à … ». Un texte propre à chaque ville, rien de recopié. */
export type City = {
  slug: string;
  name: string;
  postalCode: string;
  title: string;
  description: string;
  intro: string;
  paragraphs: string[];
  faq: { q: string; a: string }[];
};

export const cities: City[] = [
  {
    slug: "anglet",
    name: "Anglet",
    postalCode: "64600",
    title: "Création de site internet à Anglet",
    description:
      "Développeur web à Anglet, je crée des sites vitrines et des applications sur mesure pour les artisans et les indépendants. Devis gratuit.",
    intro: "Je travaille depuis Anglet. Si vous êtes ici aussi, on est voisins, et ça simplifie pas mal de choses.",
    paragraphs: [
      "À Anglet, beaucoup d'activités vivent de la saison. Écoles de surf, locations, restaurants près des plages, artisans qui tournent entre la Chambre d'Amour et le centre. Pour eux, un site doit surtout marcher sur téléphone et dire en deux secondes comment réserver ou appeler.",
      "C'est exactement ce que j'ai voulu montrer avec deux de mes démos, chacune dans un style très différent. Hegoaize Surf Eskola, une école de surf inventée à Anglet avec réservation et horaires calés sur la marée. Et Itsaslur Plomberie, un plombier fictif installé ici, avec une barre d'appel toujours visible et une page par commune.",
      "Je ne vends pas de thème tout prêt. Je pars de votre activité, je fais les maquettes, puis je code le site moi-même. Vous avez un seul interlocuteur du premier message à la mise en ligne.",
    ],
    faq: [
      {
        q: "Vous vous déplacez à Anglet ?",
        a: "Je suis sur place, donc oui si c'est utile. Mais la plupart du travail se fait très bien par mail, vous n'avez pas besoin de bloquer une demi-journée.",
      },
      {
        q: "Mon activité est saisonnière, ça change quelque chose ?",
        a: "Oui. On prévoit un site facile à mettre à jour pour les horaires et les tarifs, et on soigne le référencement avant le début de la saison, pas pendant.",
      },
    ],
  },
  {
    slug: "bayonne",
    name: "Bayonne",
    postalCode: "64100",
    title: "Création de site internet à Bayonne",
    description:
      "Création de sites internet à Bayonne pour les commerces et les artisans. Un développeur du coin, un seul interlocuteur, un devis gratuit.",
    intro: "Je suis en cours à l'IUT de Bayonne toute l'année. Je connais la ville, et je travaille à quelques minutes d'ici.",
    paragraphs: [
      "À Bayonne, les gens cherchent sur leur téléphone avant de pousser la porte d'une boutique ou d'appeler un artisan. Un site rapide, qui sort quand on tape votre métier suivi de « Bayonne », fait une vraie différence face à une simple fiche Google.",
      "Pour la démo Itsaslur Plomberie, j'ai fait une page dédiée à chaque commune, Bayonne comprise, avec un texte propre à chacune. C'est le genre de détail qui aide Google à comprendre où vous travaillez.",
      "Si vous avez déjà un site qui a vieilli, je peux aussi le reprendre. Je garde ce qui marche et je refais le reste, sans vous faire perdre votre place sur Google.",
    ],
    faq: [
      {
        q: "Je n'ai qu'une fiche Google, j'ai vraiment besoin d'un site ?",
        a: "La fiche Google est indispensable, gardez-la. Le site vient en plus. Il vous laisse expliquer ce que vous faites, montrer vos réalisations et recevoir des demandes de devis détaillées.",
      },
      {
        q: "Vous travaillez avec des commerces du centre-ville ?",
        a: "Avec n'importe quelle activité qui a besoin d'être trouvée en ligne. Commerce, artisan, profession libérale, association.",
      },
    ],
  },
  {
    slug: "biarritz",
    name: "Biarritz",
    postalCode: "64200",
    title: "Création de site internet à Biarritz",
    description:
      "Développeur web près de Biarritz, je crée des sites vitrines et des sites avec réservation pour les indépendants et les activités touristiques. Devis gratuit.",
    intro: "Biarritz est juste à côté d'Anglet. Je peux m'occuper de votre site sans que vous ayez à chercher loin.",
    paragraphs: [
      "À Biarritz, une bonne partie de vos visiteurs ne sont pas du coin. Ils vous découvrent sur leur téléphone, souvent la veille ou le matin même. Le site doit charger vite, donner les infos pratiques tout de suite et permettre de réserver sans appeler si c'est ce qu'ils préfèrent.",
      "Pour l'école de surf Hegoaize, une démo que j'ai montée, la réservation se fait en quatre étapes avec le prix qui s'affiche au fur et à mesure. Ce genre de parcours marche aussi pour un cours, une visite ou une location.",
      "Je peux aussi faire une version anglaise de votre site si une partie de votre clientèle vient de l'étranger.",
    ],
    faq: [
      {
        q: "Vous pouvez faire un site en plusieurs langues ?",
        a: "Oui. On commence souvent par le français et l'anglais, et on ajoute l'espagnol si une bonne partie de vos clients vient d'Espagne.",
      },
      {
        q: "Je peux prendre des réservations directement sur le site ?",
        a: "Oui, avec un formulaire de réservation adapté à votre activité. On peut aussi brancher un paiement d'acompte si vous en avez besoin.",
      },
    ],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
