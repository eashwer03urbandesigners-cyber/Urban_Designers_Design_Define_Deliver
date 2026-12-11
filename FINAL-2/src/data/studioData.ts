export type StudioRoute = '/' | '/work' | '/about' | '/services' | '/studio' | '/team' | '/contact';

export interface StudioServiceSector {
  id: string;
  title: string;
  detail: string;
  formOption: string;
}

export interface StudioService {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  headline: string;
  summary: string;
  sectors?: StudioServiceSector[];
  deliverables: string[];
  stack: string[];
  formOption: string;
}

export type DestinationWorldTheme =
  | 'editorial'
  | 'enterprise'
  | 'stone'
  | 'slate'
  | 'sage'
  | 'midnight'
  | 'sunlight';

export interface StudioWorkItem {
  id: string;
  index: string;
  visible: boolean;
  lotLabel: string;
  pavilionName: string;
  title: string;
  discipline: string;
  category: 'Web Development' | 'Mobile Apps' | 'UI/UX Design' | 'Digital Branding';
  year: string;
  focus: string;
  summary: string;
  architecture: string;
  craftDetails: string;
  deliverables: string[];
  features?: string[];
  workflowSteps?: string[];
  worldTheme: DestinationWorldTheme;
  facadeType: 'editorial' | 'enterprise' | 'boutique' | 'tower' | 'sanctuary' | 'hub' | 'press';
  image?: string;
  imageAlt?: string;
}

export interface ProcessStage {
  index: string;
  phase: 'Design' | 'Define' | 'Deliver';
  headline: string;
  description: string;
  artifacts: string[];
}

export interface StudioDepartment {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  focus: string;
  capabilities: string[];
  handles: {
    label: string;
    href: string;
  }[];
}

export interface StudioFaq {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_CONTACT = {
  email: 'urbandesignerscontact@gmail.com',
  emailHref: 'mailto:urbandesignerscontact@gmail.com?subject=Project%20enquiry',
  phoneDisplay: '+91 78100 46223',
  phoneHref: 'tel:+917810046223',
  whatsappNumber: '917810046223',
  whatsappHref: 'https://wa.me/917810046223',
  whatsappInquiryHref:
    'https://wa.me/917810046223?text=Hi%20URBAN%20DESIGNERS%2C%20we%20would%20like%20to%20discuss%20a%20new%20project.',
  instagramHandle: '@urbandesigners07',
  instagramHref: 'https://www.instagram.com/urbandesigners07',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_studio_showcase_1796582654711.jpg',
  alt: 'URBAN DESIGNERS studio workspace wireframes',
};

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Website Development',
    shortLabel: 'Websites',
    headline: 'High-speed marketing platforms and interactive web products.',
    summary:
      'Custom React, TypeScript, and full-stack web architectures engineered for fast loading, responsive fluid grids, and clean search discoverability.',
    deliverables: [
      'Custom frontend & full-stack engineering',
      'Interactive motion & spatial product storytelling',
      'Technical SEO, accessibility & Core Web Vitals tuning',
    ],
    stack: ['React 19', 'TypeScript', 'Node / Express', 'Tailwind CSS'],
    formOption: 'Website Development',
  },
  {
    id: 'mobile-app-development',
    index: '02',
    title: 'Mobile App Development',
    shortLabel: 'Mobile Apps',
    headline: 'Native-feeling iOS and Android applications built for daily use.',
    summary:
      'End-to-end mobile engineering with intuitive thumb-zone ergonomics, smooth 60fps transitions, offline resilience, and reliable store deployment.',
    deliverables: [
      'iOS & Android cross-platform application builds',
      'API integration, auth & real-time state sync',
      'App Store & Google Play release preparation',
    ],
    stack: ['React Native', 'TypeScript', 'REST / GraphQL', 'Expo'],
    formOption: 'Mobile App Development',
  },
  {
    id: 'ui-ux-design',
    index: '03',
    title: 'UI/UX Design',
    shortLabel: 'UI/UX',
    headline: 'Interfaces structured for immediate comprehension and low friction.',
    summary:
      'Research-backed user flows, interactive Figma prototypes, and scalable design systems that bridge human clarity with engineering precision.',
    deliverables: [
      'Information architecture & user journey mapping',
      'High-contrast interface & interaction design',
      'Tokenized Figma component libraries',
    ],
    stack: ['Figma', 'Interactive Prototyping', 'Design Tokens', 'WCAG AA'],
    formOption: 'UI/UX Design',
  },
  {
    id: 'page-handling',
    index: '04',
    title: 'Page Handling',
    shortLabel: 'Page Handling',
    headline: 'Dedicated management across your web pages and social media channels.',
    summary:
      'Unified page operations split across two focused sectors—Webpage Handling and Social Media Handling—keeping your digital presence updated, responsive, and visually consistent.',
    sectors: [
      {
        id: 'webpage-handling',
        title: 'Webpage Handling',
        detail:
          'Ongoing website content updates, landing page rollouts, layout adjustments, speed hygiene, and live page maintenance.',
        formOption: 'Webpage Handling',
      },
      {
        id: 'social-media-handling',
        title: 'Social Media Handling',
        detail:
          'Consistent visual storytelling, monthly content calendars, launch carousels, motion reels, and active channel execution.',
        formOption: 'Social Media Handling',
      },
    ],
    deliverables: [
      'Webpage updates & live site maintenance',
      'Social media calendars, reels & launch kits',
      'Cross-channel brand & performance consistency',
    ],
    stack: ['Web Operations', 'Content Systems', 'Social Strategy'],
    formOption: 'Page Handling',
  },
];

export const STUDIO_WORK: StudioWorkItem[] = [
  {
    id: '1-by-2-studio',
    index: '01',
    visible: true,
    lotLabel: 'Photography Studio Website',
    pavilionName: '1 by 2 Studio',
    title: '1 by 2 Studio',
    discipline: 'Website Development · UI/UX Design',
    category: 'Web Development',
    year: 'Client Project',
    focus: 'Editorial Portfolio, Client Booking & Gallery Platform',
    summary:
      'A photography-focused digital experience uniting full-frame portfolio presentation, streamlined client booking, private proofing galleries, and studio administration.',
    architecture:
      'Asymmetrical editorial composition anchored in ink-and-paper contrast so every photograph and booking step commands deliberate visual space.',
    craftDetails:
      'Editorial black and warm neutral surfaces punctuated by crisp cobalt and yellow interactive cues.',
    deliverables: [
      'Photography-focused digital experience',
      'Portfolio presentation',
      'Booking workflow',
      'Client galleries',
      'Administrative functionality',
    ],
    features: [
      'Photography-focused digital experience',
      'Portfolio presentation',
      'Booking workflow',
      'Client galleries',
      'Administrative functionality',
    ],
    workflowSteps: ['Portfolio', 'Booking', 'Galleries'],
    worldTheme: 'editorial',
    facadeType: 'editorial',
  },
  {
    id: 'tn-29-exports-services',
    index: '02',
    visible: true,
    lotLabel: 'Android & iOS Workforce App',
    pavilionName: 'TN 29 Exports & Services',
    title: 'TN 29 Exports & Services',
    discipline: 'Mobile App Development · UI/UX Design',
    category: 'Mobile Apps',
    year: 'Client Project',
    focus: 'Employee Attendance & Workforce Management (Android & iOS)',
    summary:
      'An employee attendance and management mobile application for Android and iOS built around biometric attendance sync, supervisor approvals, task tracking, and team reminders.',
    architecture:
      'Structured operational layout pairing clear permission flows with linear progression from daily check-in through supervisor approval and task completion.',
    craftDetails:
      'Cobalt, white, yellow, and warm neutral interface framing daily attendance, approvals, and employee task coordination.',
    deliverables: [
      'Biometric attendance integration',
      'Manager-controlled attendance',
      'Backup attendance requests',
      'Approval workflows',
      'Employee task management',
      'Birthday reminders',
    ],
    features: [
      'Biometric attendance integration',
      'Manager-controlled attendance',
      'Backup attendance requests',
      'Approval workflows',
      'Employee task management',
      'Birthday reminders',
    ],
    workflowSteps: ['Attendance', 'Approval', 'Tasks'],
    worldTheme: 'enterprise',
    facadeType: 'enterprise',
  },
  // Legacy sample entries preserved in source without deletion; hidden from UI via visible: false
  {
    id: 'atelier-commerce-mobile',
    index: '03',
    visible: false,
    lotLabel: 'Sample 01 · Commerce Ave',
    pavilionName: 'Commerce Flagship',
    title: 'Commerce Mobile Architecture',
    discipline: 'Mobile App Development · UI/UX Design',
    category: 'Mobile Apps',
    year: 'Sample',
    focus: 'Thumb-First Retail Experience',
    summary:
      'An editorial mobile storefront exploration centered on tactile product inspection, crisp typographic spacing, and a streamlined checkout flow.',
    architecture:
      'Designed around one-handed navigation zones with persistent bag state and minimal step depth between discovery and payment.',
    craftDetails:
      'High-contrast product photography paired with restrained ink-on-stone typography and instant gesture feedback.',
    deliverables: ['Mobile UX Flows', 'iOS & Android UI Kit', 'Interactive Prototype'],
    worldTheme: 'stone',
    facadeType: 'boutique',
    image: '/src/assets/images/work_mobile_commerce_1796582655795.jpg',
    imageAlt: 'Flagship smartphone displaying a retail mobile app interface on slate stone',
  },
  {
    id: 'treasury-analytics-web',
    index: '04',
    visible: false,
    lotLabel: 'Sample 02 · Exchange Row',
    pavilionName: 'Treasury Tower',
    title: 'Real-Time Financial Workspace',
    discipline: 'Website Development · UI/UX Design',
    category: 'Web Development',
    year: 'Sample',
    focus: 'High-Density Data Clarity',
    summary:
      'A financial dashboard interface built to keep tabular asset metrics, allocation charts, and activity logs legible at a glance.',
    architecture:
      'Structured using tabular numeric discipline, modular bento panels, and clear visual separation between primary portfolio totals and secondary drills.',
    craftDetails:
      'Low-glare charcoal surface calibration with high-contrast data ink and accessible chart legends.',
    deliverables: ['Web Interface Design', 'Data Visualization Spec', 'React Component Architecture'],
    worldTheme: 'slate',
    facadeType: 'tower',
    image: '/src/assets/images/work_fintech_web_1796582655860.jpg',
    imageAlt: 'Dark financial analytics workspace displayed on a frameless studio monitor',
  },
  {
    id: 'patient-care-portal',
    index: '05',
    visible: false,
    lotLabel: 'Sample 03 · Courtyard Walk',
    pavilionName: 'Clinical Sanctuary',
    title: 'Calm Clinical & Patient Portal',
    discipline: 'UI/UX Design · Design Systems',
    category: 'UI/UX Design',
    year: 'Sample',
    focus: 'Accessible Service Architecture',
    summary:
      'A cross-device patient interface simplifying telehealth session access, prescription refills, and diagnostic results into a single screen.',
    architecture:
      'Eliminates nested menus in favor of chronological action cards and plain-language status indicators.',
    craftDetails:
      'Verified WCAG AA typography scaling across tablet and desktop viewports.',
    deliverables: ['UX Audit', 'Tablet & Web UI', 'Accessibility Guidelines'],
    worldTheme: 'sage',
    facadeType: 'sanctuary',
    image: '/src/assets/images/work_healthtech_portal_1796582656677.jpg',
    imageAlt: 'Tablet flat-lay displaying a calm healthcare patient portal interface',
  },
  {
    id: 'fleet-telemetry-console',
    index: '06',
    visible: false,
    lotLabel: 'Sample 04 · Transit Bridge',
    pavilionName: 'Mobility Hub',
    title: 'Urban EV Fleet Telemetry Console',
    discipline: 'Website Development · Product Engineering',
    category: 'Web Development',
    year: 'Sample',
    focus: 'Geospatial Operations UI',
    summary:
      'An operational web console uniting live vehicle location layers, battery readiness indicators, and maintenance triage.',
    architecture:
      'Built for rapid visual scanning on wide studio displays with prioritized alert queues and split-pane telemetry.',
    craftDetails:
      'Precision monospace telemetry paired with restrained slate spatial mapping.',
    deliverables: ['Operations Dashboard UI', 'Web Application', 'Alert Hierarchy'],
    worldTheme: 'midnight',
    facadeType: 'hub',
    image: '/src/assets/images/work_mobility_platform_1796582657032.jpg',
    imageAlt: 'Urban mobility fleet telemetry web interface on a brushed aluminum display',
  },
  {
    id: 'kinetic-brand-poster-system',
    index: '07',
    visible: false,
    lotLabel: 'Sample 05 · Foundry Corner',
    pavilionName: 'Poster Press',
    title: 'Monolith Typography & Poster System',
    discipline: 'Poster & Graphic Design · Digital Branding',
    category: 'Digital Branding',
    year: 'Sample',
    focus: 'Editorial Identity System',
    summary:
      'An experimental identity and poster series exploring oversized display grotesques, strict modular grids, and high-contrast layouts.',
    architecture:
      'Built on a strict 12-column Swiss-inspired grid adaptable across print posters, social launch carousels, and web hero lockups.',
    craftDetails:
      'High-contrast typography with strict modular indexing.',
    deliverables: ['Brand Identity System', 'Poster Series', 'Social Launch Kit'],
    worldTheme: 'sunlight',
    facadeType: 'press',
  },
];

export const ABOUT_BREAKDOWN = [
  {
    index: '01',
    title: 'Software Products',
    tone: 'cobalt' as const,
    tilt: '-rotate-2',
    detail:
      'Self-developed mobile and web applications researched, designed, and engineered in-house—built as enduring digital products rather than one-off templates.',
  },
  {
    index: '02',
    title: 'Store Publishing',
    tone: 'yellow' as const,
    tilt: 'rotate-1',
    detail:
      'Direct publishing and lifecycle management of our own mobile and web applications on the Google Play Store, Apple App Store, and modern web platforms.',
  },
  {
    index: '03',
    title: 'Client IT Services',
    tone: 'black' as const,
    tilt: '-rotate-1',
    detail:
      'Custom UI/UX design, web design and development, mobile app engineering, and ongoing page operations delivered for businesses alongside our product roadmap.',
  },
];

export interface AboutOperatingTrack {
  index: string;
  id: string;
  label: string;
  headline: string;
  description: string;
  platforms: string[];
  deliverables: string[];
}

export const ABOUT_COMPANY = {
  eyebrow: 'Software Product & IT Services Company',
  headlineWords: ['Product', 'Company.', 'Client', 'Craft.'],
  stickerTagline: 'Self-Developed Apps & Client Software',
  natureOfBusinessTitle: 'Nature of Business & Core Scope',
  natureOfBusiness:
    'Software product development and IT services, including UI/UX design, mobile application development, web design and development, and publishing of self-developed mobile and web applications on app stores (Google Play Store and Apple App Store).',
  overview:
    'URBAN DESIGNERS is a product-based software development and IT services company. Our primary focus is building, refining, and publishing our own self-developed mobile and web applications across the Google Play Store, Apple App Store, and the web—while partnering with ambitious businesses to engineer custom client websites, mobile apps, and UI/UX systems alongside our internal product line.',
  productFirstNote:
    'Because we ship and maintain our own software products in live app stores every day, every client project benefits directly from battle-tested architecture, real-world store compliance, and long-term product thinking.',
  platforms: [
    {
      name: 'Google Play Store',
      detail: 'Self-developed Android applications & production store releases',
    },
    {
      name: 'Apple App Store',
      detail: 'iOS application builds, review compliance & ongoing updates',
    },
    {
      name: 'Web & WWW Platforms',
      detail: 'Modern web apps, responsive websites & cloud-connected systems',
    },
  ],
  advantages: [
    {
      index: '01',
      title: 'Product-Based Foundation',
      detail:
        'We invest continuously in proprietary mobile and web software—owning the full lifecycle from product ideation and UI architecture to live user feedback and iteration.',
    },
    {
      index: '02',
      title: 'Client Projects Alongside',
      detail:
        'Businesses engage our engineers and designers directly for bespoke web development, iOS & Android apps, UI/UX systems, and dedicated page handling.',
    },
    {
      index: '03',
      title: 'App Store Release Mastery',
      detail:
        'Publishing our own applications on Google Play and the Apple App Store keeps our deployment pipelines, security hygiene, and store review workflows sharp.',
    },
    {
      index: '04',
      title: 'Unified Web & Mobile Stack',
      detail:
        'Shared TypeScript, React, React Native, and design token foundations let both our internal products and client builds launch faster with clean code ownership.',
    },
  ],
};

export const ABOUT_OPERATING_TRACKS: AboutOperatingTrack[] = [
  {
    index: '01',
    id: 'in-house-products',
    label: 'In-House Products',
    headline: 'Self-developed mobile and web software built and owned from the ground up.',
    description:
      'As a product-based company, we conceive, design, and engineer our own software applications internally. Every release is shaped around real everyday utility, clean interface clarity, and dependable performance across devices.',
    platforms: ['Google Play Store', 'Apple App Store', 'Web Applications (WWW)'],
    deliverables: [
      'Product Research & Architecture',
      'Proprietary UI/UX Systems',
      'Cross-Platform Mobile & Web Builds',
      'Continuous Feature Updates',
    ],
  },
  {
    index: '02',
    id: 'store-publishing',
    label: 'App Store Publishing',
    headline: 'End-to-end publishing across Google Play, Apple App Store, and the web.',
    description:
      'We handle the complete release pipeline for self-developed applications—covering bundle signing, store metadata, privacy and platform policy compliance, staged rollouts, and post-release monitoring on both major mobile stores and web domains.',
    platforms: ['Google Play Console', 'App Store Connect', 'Production Web Hosting'],
    deliverables: [
      'Play Store & App Store Submissions',
      'Compliance & Review Readiness',
      'Versioned OTA & Binary Releases',
      'Crash & Performance Monitoring',
    ],
  },
  {
    index: '03',
    id: 'client-it-services',
    label: 'Client Projects & IT',
    headline: 'Dedicated software development, web, mobile, and UI/UX delivery for clients.',
    description:
      'Alongside our own product portfolio, we deliver tailored IT services and software projects for startups and growing enterprises—covering custom websites, Android & iOS apps, interface redesigns, and ongoing webpage and social handling.',
    platforms: ['Custom Web Platforms', 'Client iOS & Android Apps', 'UI/UX & Page Ops'],
    deliverables: [
      'Website Design & Engineering',
      'Client Mobile App Development',
      'Figma UI/UX Design Systems',
      'Webpage & Social Handling',
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    phase: 'Design',
    headline: 'Execute editorial UI, motion, and brand polish.',
    description:
      'Typography, asymmetrical compositions, micro-interactions, and responsive breakpoints are refined down to individual pixels and frame timings.',
    artifacts: ['High-Fidelity Screens', 'Art & Motion Direction', 'Component Specifications'],
  },
  {
    index: '02',
    phase: 'Define',
    headline: 'Audit goals, map wireframes, and define system foundations.',
    description:
      'We align on product goals, audience friction, and technical scope while constructing structural wireframes, navigation logic, information architecture, and visual hierarchy—ensuring clarity and brand foundations before production.',
    artifacts: [
      'Creative & Technical Brief',
      'Information Architecture',
      'Interactive Wireflows',
      'Design Token Foundation',
      'Engineering Blueprint',
    ],
  },
  {
    index: '03',
    phase: 'Deliver',
    headline: 'Ship clean, tested production code ready to scale.',
    description:
      'We build with modern React, TypeScript, and mobile frameworks—delivering fast load times, accessible markup, and clean handoff.',
    artifacts: ['Production Build', 'Cross-Device QA', 'Documentation & Support'],
  },
];

export const STUDIO_STORY = {
  tagline: 'Design. Define. Deliver.',
  story:
    'Urban Designers is a digital product studio for UI/UX, web, and mobile. We work directly with founders, startups, and growing businesses to build fast websites, apps, and brand systems that look unmistakable and run reliably in production.',
  vision:
    'Clarity before complexity—creating digital products where thoughtful art direction and disciplined engineering belong together.',
  mission:
    'Turn complex product ideas into approachable, high-performing experiences across web, mobile, UI/UX, and visual branding.',
  approach: [
    {
      index: '01',
      title: 'Clarity Before Complexity',
      detail:
        'We simplify sprawling product ideas into crisp, navigable flows so visitors understand your offering within seconds.',
    },
    {
      index: '02',
      title: 'Design-Led Engineering',
      detail:
        'Designers and developers collaborate from day one so typography, layout geometry, and motion survive intact into shipped code.',
    },
    {
      index: '03',
      title: 'Full Ownership & Transparency',
      detail:
        'Clean TypeScript repositories, documented design tokens, and direct demos keep your team in full control from day one.',
    },
    {
      index: '04',
      title: 'Responsive Everywhere',
      detail:
        'Every interface is intentionally sculpted for desktop monitors, tablets, iPhones, and Android phones—never scaled down as an afterthought.',
    },
  ],
};

export const TEAM_PRACTICES: StudioDepartment[] = [
  {
    id: 'creative-direction',
    index: '01',
    name: 'Creative Direction & UI/UX',
    role: 'Product Architecture & Interface Craft',
    department: 'Design Studio',
    focus:
      'Leads visual direction, information architecture, interactive prototyping, and accessibility across web and mobile products.',
    capabilities: ['Product Strategy', 'UI/UX Systems', 'Interaction Design'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'web-engineering',
    index: '02',
    name: 'Web & Interactive Engineering',
    role: 'Frontend Systems & Full-Stack Delivery',
    department: 'Engineering Lab',
    focus:
      'Builds production React, TypeScript, and Node/Express web experiences tuned for speed, accessibility, and maintainability.',
    capabilities: ['React & TypeScript', 'Full-Stack APIs', 'Performance Tuning'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'mobile-systems',
    index: '03',
    name: 'Mobile App Engineering',
    role: 'iOS & Android Product Builds',
    department: 'Mobile Unit',
    focus:
      'Designs and ships cross-platform mobile applications engineered for smooth gestures, clean state management, and reliable releases.',
    capabilities: ['iOS & Android', 'Mobile UX', 'Release Engineering'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
  {
    id: 'brand-graphic-social',
    index: '04',
    name: 'Digital Branding, Posters & Social',
    role: 'Visual Identity & Campaign Execution',
    department: 'Brand & Growth',
    focus:
      'Shapes brand systems, bold poster typography, launch assets, and cohesive social media presence for growing brands.',
    capabilities: ['Digital Branding', 'Poster Art', 'Social Systems'],
    handles: [
      { label: 'Instagram', href: STUDIO_CONTACT.instagramHref },
      { label: 'WhatsApp', href: STUDIO_CONTACT.whatsappHref },
    ],
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    id: 'faq-specialization',
    question: 'What does URBAN DESIGNERS specialize in?',
    answer:
      'URBAN DESIGNERS is a software product development and IT services company. Alongside developing and publishing our own mobile and web applications on the Google Play Store and Apple App Store, we build custom websites, iOS/Android client apps, UI/UX design systems, and manage webpage and social media handling.',
  },
  {
    id: 'faq-difference',
    question: 'What sets a product-based IT company apart from template agencies?',
    answer:
      'Because we build, launch, and maintain our own software products on live app stores, every architecture pattern, store compliance check, and UI interaction we bring to client projects is proven in real production—never generic templates.',
  },
  {
    id: 'faq-workflow',
    question: 'How does URBAN DESIGNERS take a product or client project to launch?',
    answer:
      'We work through clear milestones from product architecture and interactive Figma prototyping to full-stack web or mobile engineering, Google Play / Apple App Store deployment, and full source-code ownership.',
  },
  {
    id: 'faq-kickoff',
    question: 'Who does URBAN DESIGNERS work with and how can we start?',
    answer:
      'Alongside our self-developed product line, we partner with founders, startups, and growing businesses on custom web, mobile, and UI/UX engagements. Send a brief via our Contact page, WhatsApp, or email to receive clear scope options.',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'UI/UX Design',
  'Page Handling',
  'Webpage Handling',
  'Social Media Handling',
  'Full Product Partnership',
];
