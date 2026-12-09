export type VaultCategory =
  | 'All Creations'
  | 'AI & Productivity'
  | 'Action & Arcade Games'
  | 'Devotional & Lifestyle';

export interface ArcadeSubGame {
  title: string;
  genre: string;
  summary: string;
  accent: 'gold' | 'cyan' | 'violet';
  url: string;
}

export interface CreationActionLink {
  label: string;
  url: string;
  variant?: 'primary' | 'secondary';
}

export interface CreationItem {
  id: string;
  title: string;
  category: Exclude<VaultCategory, 'All Creations'>;
  metaLabel: string;
  tagline: string;
  description: string;
  image?: string;
  accent: 'gold' | 'cyan' | 'violet';
  highlights: string[];
  stack: string[];
  actions: CreationActionLink[];
  isCollection?: boolean;
  subGames?: ArcadeSubGame[];
}

export const STUDIO_URLS = {
  githubProfile: 'https://github.com/nirixa2498',
  googlePlayDev: 'https://play.google.com/store/apps/developer?id=Nirixa+Sathavara',
  hanumanPlayStore: 'https://play.google.com/store/apps/details?id=nirixa.crystal.sathavara',
  devpulseDevpost: 'https://devpost.com/software/devpulse-ai-hxtz78',
  devpulseGithub: 'https://github.com/nirixa2498/devpulse-ai',
  pdfStudioPlayStore: 'https://play.google.com/store/apps/details?id=pdf.docucraft.sign.pro',
  tankWarfarePlayStore:
    'https://play.google.com/store/apps/details?id=nirixa.plane.sathavara&pcampaignid=web_share',
  shivaRockPlayStore:
    'https://play.google.com/store/apps/details?id=nirixa.shiva_rock.sathavara',
  roadCrossPlayStore: 'https://play.google.com/store/apps/details?id=crosser.road.cross',
  spaceMeteorPlayStore:
    'https://play.google.com/store/apps/details?id=nirixa.space.sathavara&pcampaignid=web_share',
  rainbowBallPlayStore:
    'https://play.google.com/store/apps/details?id=nirixa.mix.sathavara&pcampaignid=web_share',
  dinoRushPlayStore:
    'https://play.google.com/store/apps/details?id=nirixa.run.sathavara&pcampaignid=web_share',
  email: 'mailto:nirixasathavara2498@gmail.com',
  whatsapp: 'https://wa.me/917572918939',
} as const;

export const VAULT_CATEGORIES: VaultCategory[] = [
  'All Creations',
  'AI & Productivity',
  'Action & Arcade Games',
  'Devotional & Lifestyle',
];

export const CREATIONS: CreationItem[] = [
  {
    id: 'mahabali-hanuman',
    title: 'Mahabali Panchmukhi Hanuman',
    category: 'Devotional & Lifestyle',
    metaLabel: 'Flagship App · 5,000+ Downloads',
    tagline:
      'Digital sanctuary featuring Hanuman Chalisa, Aarti, Bhajans, 108-bead digital Jaap Mala, Virtual Temple, and daily spiritual alerts.',
    description:
      'Designed as a serene, tactile spiritual companion on Android, Mahabali Panchmukhi Hanuman combines synchronized audio recitations, a haptic 108-bead Jaap Mala counter, an interactive Virtual Temple experience, and scheduled daily prayer reminders with offline-ready playback.',
    image: '/src/assets/images/app_mahabali_hanuman_1796541714035.jpg',
    accent: 'gold',
    highlights: [
      'Interactive 108-bead digital Jaap Mala with tactile feedback and cycle tracking',
      'Curated Hanuman Chalisa, Aarti, and Bhajan library with offline playback',
      'Virtual Temple mode with ceremonial diya lighting and devotional ambience',
      'Daily spiritual alerts and festival reminders tailored for morning rituals',
    ],
    stack: ['Kotlin', 'Android SDK', 'Media3 Audio', 'Material UI', 'Local Notifications'],
    actions: [
      {
        label: 'Get on Google Play',
        url: STUDIO_URLS.hanumanPlayStore,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'devpulse-ai',
    title: 'DevPulse AI',
    category: 'AI & Productivity',
    metaLabel: 'Featured AI Innovation · Amazon Developer Hackathon',
    tagline:
      'Autonomous self-healing AI developer companion that diagnoses terminal errors and generates patches.',
    description:
      'Built for the Amazon Developer Hackathon (Build, Ship, Shape), DevPulse AI acts as an autonomous self-healing developer companion that monitors terminal output, diagnoses stack traces and runtime failures, and synthesizes ready-to-apply code patches.',
    image: '/src/assets/images/app_devpulse_ai_1796541714072.jpg',
    accent: 'cyan',
    highlights: [
      'Autonomous terminal error diagnosis and root-cause analysis',
      'Automated patch generation for broken builds and runtime exceptions',
      'Low-friction developer workflow built for rapid Build, Ship, Shape cycles',
      'Showcased with live video walkthrough on Devpost and open source on GitHub',
    ],
    stack: ['Generative AI', 'Gemini', 'Kotlin', 'Autonomous Diagnostics', 'Smart Automation'],
    actions: [
      {
        label: 'Watch Demo',
        url: STUDIO_URLS.devpulseDevpost,
        variant: 'primary',
      },
      {
        label: 'GitHub Repo',
        url: STUDIO_URLS.devpulseGithub,
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'pdf-editor-ai-sign',
    title: 'PDF Editor, Scanner & AI Sign',
    category: 'AI & Productivity',
    metaLabel: 'AI Utility · Offline-First Studio',
    tagline:
      'Offline-first document studio powered by AI PDF Summarizer, AI Background Remover, smart camera scanner, and vector e-signatures.',
    description:
      'A pocket-sized document powerhouse engineered for speed and privacy. Scan physical paperwork with automatic edge perspective correction, strip messy backgrounds with AI segmentation, generate crisp executive PDF summaries, and sign contracts with razor-sharp vector ink.',
    image: '/src/assets/images/app_pdf_studio_1796541714370.jpg',
    accent: 'violet',
    highlights: [
      'AI PDF Summarizer extracting key action items from lengthy documents',
      'On-device AI Background Remover for clean ID and document cutouts',
      'Multi-page smart camera scanner with auto-crop and contrast enhancement',
      'Smooth pressure-inspired vector e-signatures ready for instant export',
    ],
    stack: ['Kotlin', 'Vertex AI', 'ML Kit Vision', 'Vector Canvas', 'Android SDK'],
    actions: [
      {
        label: 'Get on Google Play',
        url: STUDIO_URLS.pdfStudioPlayStore,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'tank-plane-warfare',
    title: 'Tank Plane Warfare',
    category: 'Action & Arcade Games',
    metaLabel: 'Action Strategy · Real-Time Combat',
    tagline:
      'Real-time tactical combat game featuring ground tank warfare and aerial dogfights with low-latency touch controls.',
    description:
      'Command armored ground divisions and supersonic air squadrons across shifting tactical battlefields. Engineered for zero-lag 60fps mobile combat with dual-thumb precision steering, projectile physics, and escalating wave encounters.',
    image: '/src/assets/images/game_tank_warfare_1796541716449.jpg',
    accent: 'gold',
    highlights: [
      'Seamless ground tank maneuvers paired with high-speed aerial dogfights',
      'Low-latency touch controls tuned for rapid arcade reaction times',
      'Custom explosion particles, dynamic ballistic trajectories, and impact audio',
      'Optimized 60fps rendering across a wide range of Android handsets',
    ],
    stack: ['Java / Kotlin', 'Custom 2D Physics', '60fps Game Loop', 'Spatial Audio'],
    actions: [
      {
        label: 'Play on Google Play',
        url: STUDIO_URLS.tankWarfarePlayStore,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'tic-tac-toe-shiva-x-rock',
    title: 'Tic Tac Toe: Shiva X Rock',
    category: 'Action & Arcade Games',
    metaLabel: 'Strategy Arena · Multi-Tier AI',
    tagline:
      'Stylized 1v1 board battle featuring custom animated themes and multi-tier smart AI opponents.',
    description:
      'A sleek reinvention of classic tactical grid combat. Challenge friends locally or test your foresight against calibrated AI tiers—from casual warm-up bots to unbeaten minimax strategists—wrapped in animated stone-and-neon arena skins.',
    image: '/src/assets/images/game_shiva_rock_1796541715905.jpg',
    accent: 'cyan',
    highlights: [
      'Multi-tier smart AI opponents scaling from Beginner to Grandmaster',
      'Local 1v1 pass-and-play duel mode with instant round rematches',
      'Custom animated board themes with fluid win-line strike effects',
      'Crisp synthesized sound cues and tactile move animations',
    ],
    stack: ['Kotlin', 'Minimax AI Engine', 'Custom Animations', 'Material UI'],
    actions: [
      {
        label: 'Play on Google Play',
        url: STUDIO_URLS.shivaRockPlayStore,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'arcade-universe-collection',
    title: 'Arcade Universe Collection',
    category: 'Action & Arcade Games',
    metaLabel: 'Google Play Arcade Hits · 4 Live Titles',
    tagline:
      'Showcase banner featuring Road Cross: Chicken Traffic Run, Space Meteor Shoot, Rainbow Ball Sort, and Dino Speed Rush.',
    description:
      'Four distinct arcade experiences crafted around tight feedback loops, snappy one-hand or dual-tap controls, and vibrant visual clarity—ranging from endless traffic dashes and deep-space meteor blasts to relaxing chromatic sorting puzzles.',
    accent: 'gold',
    isCollection: true,
    highlights: [
      'Road Cross: Chicken Traffic Run — Precision lane-hopping through high-speed grids',
      'Space Meteor Shoot — Rapid-fire orbital defense against incoming asteroid waves',
      'Rainbow Ball Sort — Satisfying logic puzzle with smooth color physics',
      'Dino Speed Rush — High-velocity endless runner with escalating obstacle tempo',
    ],
    subGames: [
      {
        title: 'Road Cross: Chicken Traffic Run',
        genre: 'Endless Reflex Arcade',
        summary: 'Dodge multi-lane traffic grids and time every hop across dynamic intersections.',
        accent: 'gold',
        url: STUDIO_URLS.roadCrossPlayStore,
      },
      {
        title: 'Space Meteor Shoot',
        genre: 'Orbital Blaster',
        summary: 'Pilot an interceptor starfighter and shatter incoming asteroid swarms.',
        accent: 'cyan',
        url: STUDIO_URLS.spaceMeteorPlayStore,
      },
      {
        title: 'Rainbow Ball Sort',
        genre: 'Logic & Color Puzzle',
        summary: 'Organize luminous spheres across glass tubes with fluid physics.',
        accent: 'violet',
        url: STUDIO_URLS.rainbowBallPlayStore,
      },
      {
        title: 'Dino Speed Rush',
        genre: 'Turbo Endless Runner',
        summary: 'Sprint, vault, and chain speed boosts through accelerating terrain.',
        accent: 'gold',
        url: STUDIO_URLS.dinoRushPlayStore,
      },
    ],
    stack: ['Android SDK', 'Kotlin / Java', '60fps Canvas', 'Physics & Audio'],
    actions: [
      {
        label: 'Explore All Arcade Games',
        url: STUDIO_URLS.googlePlayDev,
        variant: 'primary',
      },
    ],
  },
];
