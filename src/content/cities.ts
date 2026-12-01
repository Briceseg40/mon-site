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
    intro: "Je travaille depuis Anglet. Si vous êtes ici aussi, on est voisins, même si tout se fait par écrit ou en appel.",
    paragraphs: [
      "À Anglet, beaucoup d'activités vivent de la saison. Écoles de surf, locations, restaurants près des plages, artisans qui tournent entre la Chambre d'Amour et le centre. Pour eux, un site doit surtout marcher sur téléphone et dire en deux secondes comment réserver ou appeler.",
      "C'est exactement ce que j'ai voulu montrer avec deux de mes démos, chacune dans un style très différent. Hegoaize Surf Eskola, une école de surf inventée à Anglet avec réservation et horaires calés sur la marée. Et Itsaslur Plomberie, un plombier fictif installé ici, avec une barre d'appel toujours visible et une page par commune.",
      "Je ne vends pas de thème tout prêt. Je pars de votre activité, je fais les maquettes, puis je code le site moi-même. Vous avez un seul interlocuteur du premier message à la mise en ligne.",
    ],
    faq: [
      {
        q: "On doit se rencontrer ?",
        a: "Non. Je travaille à distance, par écrit ou en appel si vous préférez. Vous n'avez pas besoin de bloquer une demi-journée, et moi je peux avancer entre deux cours.",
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
  {
    slug: "saint-jean-de-luz",
    name: "Saint-Jean-de-Luz",
    postalCode: "64500",
    title: "Création de site internet à Saint-Jean-de-Luz",
    description:
      "Création de sites internet pour les commerces, restaurants et indépendants de Saint-Jean-de-Luz. Je travaille à distance depuis Anglet, par écrit ou en appel.",
    intro: "Je suis à Anglet, à une vingtaine de minutes. Mais on n'aura pas besoin de se croiser, tout se fait par écrit ou en appel.",
    paragraphs: [
      "À Saint-Jean-de-Luz, beaucoup de clients découvrent une boutique ou un restaurant sur leur téléphone, en se baladant entre le port et la plage. Le site doit charger vite et dire tout de suite où vous trouver, quand vous êtes ouvert et comment réserver.",
      "Pour un restaurant ou une cave, j'ai monté la démo Ardoa, un site façon magazine avec une carte qui change selon le marché. Pour une activité qui prend des réservations, la démo Hegoaize montre un parcours en quelques étapes avec le prix qui s'affiche au fur et à mesure.",
      "Je peux aussi faire une version espagnole ou anglaise si une partie de vos clients vient d'ailleurs.",
    ],
    faq: [
      {
        q: "Vous ne vous déplacez pas, c'est un problème ?",
        a: "En pratique, non. On échange par mail, je vous envoie les maquettes et une adresse de test pour suivre l'avancement. Si vous préférez parler de vive voix, on s'appelle.",
      },
      {
        q: "Mon site peut-il être en espagnol ?",
        a: "Oui. On commence souvent par le français, puis on ajoute l'espagnol ou l'anglais selon vos clients.",
      },
    ],
  },
  {
    slug: "hossegor",
    name: "Hossegor",
    postalCode: "40150",
    title: "Création de site internet à Hossegor",
    description:
      "Création de sites internet pour les écoles de surf, boutiques et locations d'Hossegor et de Capbreton. Je travaille à distance depuis Anglet, par écrit ou en appel.",
    intro: "Hossegor, c'est déjà les Landes, mais c'est tout près d'Anglet. Je travaille à distance, par écrit ou en appel, donc ça ne change rien.",
    paragraphs: [
      "Entre Hossegor et Capbreton, une bonne partie de l'activité tourne autour de la saison et du surf. Les gens cherchent un cours, une location ou une boutique depuis leur téléphone, souvent la veille. Il leur faut les horaires, les prix et un moyen de réserver sans avoir à appeler.",
      "C'est exactement ce que j'ai voulu montrer avec Hegoaize, une école de surf que j'ai inventée. La réservation se fait en quatre étapes et les horaires des cours suivent la marée.",
      "Et puisque ODO40 était une association des Landes, je connais un peu le coin aussi.",
    ],
    faq: [
      {
        q: "On peut tout faire à distance ?",
        a: "Oui. Les échanges se font par mail, vous validez les maquettes en ligne et vous suivez l'avancement sur une adresse de test. Un appel si vous en avez envie.",
      },
      {
        q: "Mon activité ferme l'hiver, c'est le bon moment pour faire un site ?",
        a: "C'est même le meilleur. On a le temps de bien faire et le site est prêt et référencé avant que la saison reparte.",
      },
    ],
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
