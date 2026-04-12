import type {
  AboutData,
  ContactContent,
  EducationData,
  ExperienceData,
  HobbyData,
  NavItem,
  PortfolioData,
  SkillCategoryData,
} from './types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Moi' },
  { id: 'skills', label: 'Competences' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'loisirs', label: 'Loisirs' },
  { id: 'contact', label: 'Contact' },
]

// -----------------------------------------------------------------------------
// Hero / presentation principale du CV.
// -----------------------------------------------------------------------------
export const ABOUT_DATA: AboutData = {
  profileImage: '/images/photo_profil.jpg',
  profileAlt: 'Nathan',
  title: "Salut, moi c'est Nathan RIVIERE",
  subtitle: 'Developpeur',
  cvHref: '/docs/CV_NATHAN_RIVIERE.pdf',
  cvLabel: 'Telecharger mon CV',
  paragraphs: [
    [
      {
        text: "Etudiant en informatique passionne par le developpement logiciel et les nouvelles technologies, je cherche a approfondir mes competences en programmation et en conception d'applications.",
      },
    ],
    [
      { text: "J'ai deja travaille sur plusieurs projets universitaires et personnels en " },
      { text: 'Python', kind: 'lang' },
      { text: ', ' },
      { text: 'Java', kind: 'lang' },
      { text: ' et ' },
      { text: 'JavaScript', kind: 'lang' },
      {
        text: ", qui m'ont permis de renforcer mes connaissances en algorithmique et en developpement web.",
      },
    ],
    [
      {
        text: 'Curieux, rigoureux et motive, je souhaite rejoindre une equipe dynamique pour apprendre, contribuer et progresser dans un environnement stimulant.',
      },
    ],
    [
      { text: "Actuellement a la recherche d'un stage en developpement informatique." },
    ],
  ],
}

// -----------------------------------------------------------------------------
// Competences organisees par colonne pour garder le rendu actuel.
// -----------------------------------------------------------------------------
export const SKILLS_LEFT_COLUMN: SkillCategoryData[] = [
  {
    title: 'Dev Web',
    items: [
      {
        title: 'HTML & CSS',
        description: [
          { text: 'Maitrise des fondamentaux du web. Experiences avec ' },
          { text: 'PHP', kind: 'lang' },
          { text: ' et ' },
          { text: 'Bootstrap', kind: 'lang' },
          { text: '.' },
        ],
      },
      {
        title: 'JavaScript',
        description: [
          { text: 'Competences en ' },
          { text: 'JavaScript', kind: 'lang' },
          { text: ' et ' },
          { text: 'jQuery', kind: 'lang' },
          { text: ' pour rendre les pages interactives.' },
        ],
      },
      {
        title: 'React',
        description: [
          { text: 'Experience avec ' },
          { text: 'React', kind: 'lang' },
          { text: ' pour construire des interfaces dynamiques et des SPA.' },
        ],
      },
    ],
  },
  {
    title: 'Dev logicielle',
    items: [
      {
        title: 'Java',
        description: [
          { text: 'Connaissances solides en ' },
          { text: 'Java', kind: 'lang' },
          { text: ', projets academiques et exercices de programmation.' },
        ],
      },
      {
        title: 'Kotlin',
        description: [
          { text: 'Developpement mobile et logiciel avec ' },
          { text: 'Kotlin', kind: 'lang' },
          { text: ' (applications Android).' },
        ],
      },
      {
        title: 'Langage C',
        description: [
          { text: 'Notions de programmation en ' },
          { text: 'C', kind: 'lang' },
          { text: ' et algorithmique.' },
        ],
      },
    ],
  },
]

export const SKILLS_RIGHT_COLUMN: SkillCategoryData[] = [
  {
    title: 'Gestion des donnees',
    items: [
      {
        title: 'SQL',
        description: [
          {
            text: 'Bonne pratique de SQL (MySQL, phpMyAdmin) pour la gestion de bases de donnees.',
          },
        ],
      },
    ],
  },
  {
    title: 'Reseau',
    items: [
      {
        title: 'Reseau & Systemes',
        description: [
          { text: 'Notions de reseau, configuration basique et administration systeme.' },
        ],
      },
    ],
  },
  {
    title: 'Complementaires',
    items: [
      {
        title: 'Anglais',
        description: [{ text: 'Niveau C1 - comprehension et communication efficaces.' }],
      },
      {
        title: 'Outils / Methodes',
        description: [
          { text: 'Git', kind: 'lang' },
          { text: ', gestion de projet, bonnes pratiques de developpement.' },
        ],
      },
      {
        title: 'Permis',
        description: [
          { text: 'Permis ' },
          { text: 'B', kind: 'strong' },
          { text: ' - Vehicule leger.' },
        ],
      },
    ],
  },
]

// -----------------------------------------------------------------------------
// Parcours professionnel.
// -----------------------------------------------------------------------------
export const EXPERIENCE_ITEMS: ExperienceData[] = [
  {
    organization: 'Enseignement dans le secondaire',
    role: 'Professeur de Mathematiques en College',
    period: '2018 - 2019',
    tasks: [
      'Enseigner les mathematiques dans des classes de sixieme.',
      'Enseigner des notions de programmation avec Scratch.',
      'Travailler en equipe et cooperer avec les parents.',
    ],
    inverted: false,
  },
  {
    organization: 'Enseignement dans le secondaire',
    role: 'Professeur de Mathematiques en Lycee',
    period: '2017 - 2018',
    tasks: [
      'Enseigner les mathematiques dans des classes de seconde.',
      'Enseigner des notions de programmation avec Python.',
      'Aborder les methodes et pratiques scientifiques.',
      'Travailler en equipe et cooperer avec les parents.',
    ],
    inverted: true,
  },
]

// -----------------------------------------------------------------------------
// Parcours academique.
// -----------------------------------------------------------------------------
export const EDUCATION_ITEMS: EducationData[] = [
  {
    period: '2013-2015',
    school: 'Lycee Leconte de Lisle',
    degree: 'CPGE MPSI-MP',
    details: ['Mathematiques', 'Physique', "Sciences de l'ingenieur"],
    withAward: true,
  },
  {
    period: '2016',
    school: 'Universite de la Reunion',
    degree: 'Licence de Mathematiques',
    details: ['Analyse', 'Algebre', 'Geometrie', 'Probabilites'],
    withAward: true,
  },
  {
    period: '2016-2019',
    school: 'Universite de la Reunion',
    degree: 'MEEF Mathematiques',
    details: ['Mathematiques, Epistemologie, Didactique', 'Stage en etablissement'],
    withAward: false,
  },
  {
    period: '2020-2022',
    school: 'Universite de la Reunion',
    degree: "Licence d'informatique",
    details: ['Langages de programmation', 'Analyse de donnees', 'Reseau'],
    withAward: true,
  },
]

// -----------------------------------------------------------------------------
// Projets et portfolios visibles sur la page.
// -----------------------------------------------------------------------------
export const PORTFOLIO_ITEMS: PortfolioData[] = [
  {
    href: '/voyage',
    imageSrc: '/images/voyage.png',
    alt: 'voyage',
    mode: 'spa',
  },
  {
    href: '/serpent',
    imageSrc: '/images/serpent.png',
    alt: 'serpent',
    mode: 'spa',
  },
  {
    href: '/actrices',
    imageSrc: '/images/actrices.png',
    alt: 'actrices',
    mode: 'spa',
  },
  {
    imageSrc: '/images/burger.png',
    alt: 'burger',
    mode: 'legacy',
    subItems: [
      { label: 'Burger', href: '/burger/' },
      { label: 'Admin', href: '/burger/admin/' },
    ],
  },
  {
    href: '/android',
    imageSrc: '/images/android.jpg',
    alt: 'android',
    mode: 'spa',
  },
  {
    href: 'https://movies.rivierenathan.fr/demo',
    imageSrc: '/images/movies.png',
    alt: 'movies',
    mode: 'legacy',
  },
]

// -----------------------------------------------------------------------------
// Loisirs / centre d'interet.
// -----------------------------------------------------------------------------
export const HOBBIES: HobbyData[] = [
  { title: 'Escalade', description: 'Pratique reguliere en salle et en falaise.' },
  { title: 'Cinema', description: 'Passion pour le cinema de divertissement.' },
]

// -----------------------------------------------------------------------------
// Formulaire de contact et microcopy associe.
// -----------------------------------------------------------------------------
export const CONTACT_CONTENT: ContactContent = {
  apiBaseUrl: 'https://api.rivierenathan.fr',
  apiPath: '/cv-api/v1/contact/cv',
  title: 'Contact',
  labels: {
    firstname: 'Prenom *',
    name: 'Nom *',
    email: 'E-Mail *',
    phone: 'Telephone',
    message: 'Message *',
  },
  placeholders: {
    firstname: 'Votre prenom',
    name: 'Votre nom',
    email: 'Votre e-mail',
    phone: 'Votre telephone',
    message: 'Votre message',
  },
  requiredNote: [
    { text: '* Ces informations sont requises.' },
  ],
  submitDefault: 'Envoyer',
  submitPending: 'Envoi...',
  submitSuccessMessage: "Votre message a bien ete envoye. Merci de m'avoir contacte.",
  submitValidationMessage: 'Certains champs doivent etre corriges avant lenvoi.',
  submitErrorMessage: "Le formulaire n'est pas disponible pour le moment. Reessayez plus tard.",
  submitNetworkErrorMessage: 'Erreur reseau: impossible de joindre le serveur de contact.',
}

// -----------------------------------------------------------------------------
// Texte de pied de page.
// -----------------------------------------------------------------------------
export const FOOTER_TEXT = 'Faire un site web'
