import { SITE_MEDIA } from '@/components/pack/shared/heroAsset';
import type { Article, Project, ServiceOffering } from '@/types/studio';

export const SITE = {
  name: 'HYDRATECH',
  domain: 'HYDRATECH',
  tagline: 'Inner Tech Masterminds',
  line: 'The future made simple, effortlessly like water.',
  statement: 'Tech that breathes, making waves, quietly.',
  phone: '0793911356',
  phoneHref: 'tel:0793911356',
  email: 'hydratech254@gmail.com',
  emailHref: 'mailto:hydratech254@gmail.com',
  description:
    'A studio for websites, software, mobile apps, API integrations, cloud databases, maintenance and print.',
} as const;

export const SOCIALS = [
  {
    name: 'Instagram',
    handle: 'hydra_tech_world',
    href: 'https://instagram.com/hydra_tech_world',
  },
  {
    name: 'Facebook',
    handle: 'HydraTech',
    href: 'https://facebook.com/HydraTech',
  },
  {
    name: 'X',
    handle: 'Hydratech_Official',
    href: 'https://x.com/Hydratech_Official',
  },
  {
    name: 'TikTok',
    handle: 'Hydratech_Official',
    href: 'https://tiktok.com/@Hydratech_Official',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Documentation', to: '/documentation' },
] as const;

export const SERVICES: ServiceOffering[] = [
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Marks, type and layout systems that stay legible from a business card to a building sign.',
    deliverables: [
      'Identity and mark construction',
      'Type and colour systems',
      'Brand guidelines',
      'Artwork ready for print',
    ],
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    description:
      'Responsive sites built on clean structure, quick loading and content the owner can maintain.',
    deliverables: [
      'Marketing and studio sites',
      'Content-managed pages',
      'Performance and accessibility passes',
      'Analytics-ready structure',
    ],
  },
  {
    slug: 'api-integration',
    title: 'API Integration',
    description:
      'We connect the tools a business already runs and make the data agree between them.',
    deliverables: [
      'REST and webhook connections',
      'Third-party service setup',
      'Data mapping and validation',
      'Failure handling and retries',
    ],
  },
  {
    slug: 'database-cloud-setup',
    title: 'Database & Cloud Setup',
    description:
      'A home for the data, sized to the work and documented for whoever comes next.',
    deliverables: [
      'Schema and access design',
      'Row-level security rules',
      'Backup and restore planning',
      'Cloud environment setup',
    ],
  },
  {
    slug: 'system-maintenance',
    title: 'System Maintenance',
    description:
      'The unglamorous work that keeps the parts which already work working.',
    deliverables: [
      'Dependency updates',
      'Monitoring and alerts',
      'Bug triage and fixes',
      'Scheduled checkups',
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    description:
      'Internal tools and business systems that remove a manual step from someone’s week.',
    deliverables: [
      'Workflow tools',
      'Admin dashboards',
      'Reporting views',
      'Automation scripts',
    ],
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    description:
      'Small, focused apps for the jobs that happen away from a desk.',
    deliverables: [
      'Cross-platform apps',
      'Offline-tolerant forms',
      'Notification flows',
      'Release support',
    ],
  },
  {
    slug: 'portfolio-websites',
    title: 'Portfolio Websites',
    description:
      'A personal site that reads like the work instead of like a template.',
    deliverables: [
      'Case study structure',
      'Image and motion direction',
      'Writing support',
      'Fast image delivery',
    ],
  },
  {
    slug: 'posters-flyers',
    title: 'Posters & Flyers',
    description:
      'Print that carries the same voice as the screen, from A6 handbills to large format.',
    deliverables: [
      'Poster layouts',
      'Flyer sets',
      'Print-ready artwork',
      'Export and bleed checks',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'stock-sync-api',
    title: 'Stock Sync API',
    summary:
      'A small integration layer that keeps an online catalogue and a shop floor sheet from disagreeing.',
    imageSrc: SITE_MEDIA.section_1,
    imageAlt: 'A studio desk with two monitors showing code and layout grids',
    meta: '2025 · TypeScript, PostgreSQL, REST',
    category: 'Software',
    illustrative: true,
    content: [
      'Illustrative concept. A retail team maintained stock in two places: a spreadsheet on the shop floor and a catalogue in their website. Every evening someone copied numbers between them, and every week something was oversold.',
      'The build was a narrow service rather than a new platform. It read both sources on a schedule, compared counts, applied one rule per direction and wrote an audit line for every change.',
      'The useful part was not the sync itself. It was the small exceptions list, so a person could see the four products that disagreed and decide, instead of reconciling a thousand rows.',
    ],
  },
  {
    slug: 'billing-dashboard',
    title: 'Billing Dashboard',
    summary:
      'A utility billing view that shows the numbers, the exceptions and nothing else.',
    imageSrc: SITE_MEDIA.section_4,
    imageAlt: 'A laptop on a dark studio desk showing a clean data dashboard',
    meta: '2025 · React, SQL, role-based access',
    category: 'Cloud',
    illustrative: true,
    content: [
      'Illustrative concept. A small water service needed to see which accounts were paid, which were late and which readings looked wrong, without exporting everything to a spreadsheet first.',
      'The dashboard was built around three questions, each answered above the fold. Tables carry the detail, but the exceptions are sorted to the top and each row opens into its own history.',
      'Access is row-level: agents see the routes they are responsible for, supervisors see the whole area. Nothing is hidden from the audit trail.',
    ],
  },
  {
    slug: 'field-notes',
    title: 'Field Notes',
    summary:
      'Survey notes captured where there is no signal, synced when the phone finds one.',
    imageSrc: SITE_MEDIA.section_6,
    imageAlt: 'A smartphone on a dark desk showing a minimal field survey form',
    meta: '2024 · React Native, offline storage',
    category: 'Mobile',
    illustrative: true,
    content: [
      'Illustrative concept. Field teams recorded readings on paper because the sites they visited had no usable connection. Notes came back damp, late or both.',
      'The app writes locally first and treats the network as an optional guest. A reading is complete when it is saved on the device; syncing is a background concern with a visible queue and a retry that does not duplicate entries.',
      'Forms are short by design: one screen, large controls, and no field that cannot be answered while standing up.',
    ],
  },
  {
    slug: 'kerbside-studio',
    title: 'Kerbside Studio',
    summary:
      'A portfolio site for a photographer, built around three case studies and a booking path.',
    imageSrc: SITE_MEDIA.section_2,
    imageAlt: 'A minimal studio interior with concrete walls, glass and daylight',
    meta: '2024 · Vite, React, content-managed',
    category: 'Web',
    illustrative: true,
    content: [
      'Illustrative concept. A photographer with strong images and a slow site. The work loaded last, after fonts, scripts and a slideshow nobody asked for.',
      'The rebuild keeps the images large and makes them the first thing that arrives. Three case studies carry the story; the rest live in a quiet index. Booking is one form, visible from every page.',
      'Images are pre-sized, lazy below the fold, and every caption names the place and the year, because clients search for those.',
    ],
  },
  {
    slug: 'currents-identity',
    title: 'Currents Identity',
    summary:
      'A mark and a poster system for a small water treatment brand, printed in two inks.',
    imageSrc: SITE_MEDIA.section_5,
    imageAlt: 'A printed poster and flyer set on a dark surface in pale blue ink',
    meta: '2023 · Identity, print production',
    category: 'Design',
    illustrative: true,
    content: [
      'Illustrative concept. A water treatment supplier needed an identity that would survive being photocopied, stencilled on a tank and printed on a handbill.',
      'The mark is built from two curves and one cut, so it holds at 12 mm and at three metres. The poster set uses a single ink on uncoated stock, with a pale second pass for the wave.',
      'Everything ships as editable artwork plus a plain-language sheet that explains the spacing, the ink and the one thing not to do.',
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'ship-the-boring-version-first',
    title: 'Ship the boring version first',
    category: 'Engineering',
    date: '18 November 2026',
    readingTime: '6 min read',
    excerpt:
      'Most delays come from building the interesting eighty percent of a system before agreeing on the boring twenty.',
    imageSrc: SITE_MEDIA.section_1,
    imageAlt: 'A studio desk with monitors showing code and layout grids',
    content: [
      'Every project has an interesting part and a boring part. The interesting part is the interface, the motion, the thing the client will show someone. The boring part is who can see a record, what happens when a field is empty, and how the work is undone when someone makes a mistake.',
      'The boring part is also the part that decides whether the interesting part can ship. If the access rules are wrong, a beautiful page is a preview. If the empty state is undefined, the first real user finds it for you.',
      'So we agree on the boring twenty before writing the interesting eighty. One page of decisions: the records, the roles, the states, the one action that matters on day one. It is not a specification. It is a short list that everybody can read and disagree with early.',
      'The result rarely feels slower to the person paying for it. The work that would have appeared in week six appears in week three, because nothing upstream is still moving.',
    ],
  },
  {
    slug: 'a-database-is-a-promise-about-the-future',
    title: 'A database is a promise about the future',
    category: 'Data',
    date: '2 October 2026',
    readingTime: '5 min read',
    excerpt:
      'Schema decisions outlive the sprint that made them, so we keep them small enough to change.',
    imageSrc: SITE_MEDIA.section_4,
    imageAlt: 'A laptop on a dark desk showing a data dashboard',
    content: [
      'A table outlives the feature that created it. Names get copied into reports, exports and other people’s spreadsheets. That is why we treat naming as a design decision rather than a typing exercise.',
      'We keep columns few and meanings narrow. A status field gets the smallest set of states the business actually uses; everything else is history, and history belongs in its own row, not in a longer string.',
      'The test we apply is simple: can someone joining in a year read this schema and predict how the product behaves? If not, the schema is holding opinions that belong in code.',
    ],
  },
  {
    slug: 'what-a-studio-site-owes-its-visitor',
    title: 'What a studio site owes its visitor',
    category: 'Studio',
    date: '21 August 2026',
    readingTime: '4 min read',
    excerpt:
      'Fast pages, real contact details and work described honestly still outperform any effect.',
    imageSrc: SITE_MEDIA.section_3,
    imageAlt: 'Printed posters and brand stationery laid out on a dark surface',
    content: [
      'A studio site has one job before it has any other: let a stranger decide whether to talk to you. That decision needs three things, in this order: proof that you exist, proof that you can do the work, and a way to start.',
      'Proof that you exist is unglamorous. A phone number that connects, an email that is read, a page that loads on a mid-range phone in a weak signal area.',
      'Proof of work is not a gallery of screenshots. It is a short account of a problem, what was built, and what changed. Concept work can carry this, as long as it is labelled as concept work.',
      'The way to start should be visible from anywhere: one form, two direct contact routes, no maze.',
    ],
  },
];

export const SERVICE_OPTIONS = [...SERVICES.map((service) => service.title), 'Several of these'];

export const BUDGET_OPTIONS = [
  'Under KES 50,000',
  'KES 50,000 – 150,000',
  'KES 150,000 – 400,000',
  'Above KES 400,000',
  'Not sure yet',
];

export const APPROACH = [
  {
    title: 'Understand',
    body: 'We read the business before the brief. What is recorded, by whom, and what breaks today. The first deliverable is usually a shorter scope.',
  },
  {
    title: 'Build',
    body: 'The smallest working version, in the open, with the boring rules settled first. You see it on a real URL, not in a screenshot.',
  },
  {
    title: 'Maintain',
    body: 'A hand-over that names the parts, then a maintenance rhythm that suits the system rather than the invoice cycle.',
  },
];