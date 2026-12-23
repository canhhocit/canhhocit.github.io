export interface NavItem {
  id: string
  label: string
}

export interface FocusArea {
  title: string
  description: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: 'Microservices' | 'Enterprise / GovTech' | 'Modular Monolith / EdTech' | string
  description: string
  highlights: string[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  architecture?: string
  isFeatured?: boolean
  metrics: string[]
  problem: string
  solution: string
  architectureNodes: string[]
  learnings: string[]
}

export interface SkillCategory {
  name: string
  skills: string[]
}

export interface SdlcStep {
  step: string
  title: string
  description: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'career-focus', label: 'Focus' },
  { id: 'contact', label: 'Contact' },
]

export const PERSONAL_INFO = {
  name: 'Pham Huu Canh',
  title: 'Full-Stack Developer',
  initials: 'HC',
  currentRole: 'Software Engineering Intern',
  company: 'DNT Group | AMZ Company',
  email: 'canhhuu26@gmail.com',
  github: 'https://github.com/canhhocit',
  linkedin: 'https://www.linkedin.com/in/c%E1%BA%A3nh-ph%E1%BA%A1m-bb67ab3a7/',
  avatar: '/avt.jpg',
  heroSubtitle: 'HELLO, I\'M',
  heroIntro: 'I build thoughtful digital experiences and reliable software systems, from frontend interfaces to backend services.',
  heroSupporting: 'Currently growing as a software engineer at DNT Group | AMZ Company.',
}

export const ABOUT_DATA = {
  heading: 'About Me',
  bio: "I'm a final-year student (expected to graduate in 2027) and a developer focused on building practical software products and understanding how their components work together. My interests span backend engineering, modern frontend development, system design, and deployment. I enjoy learning through hands-on work and continuously improving the quality and maintainability of my code.",
  focusAreas: [
    {
      title: 'Full-Stack Development',
      description: 'Connecting frontend experiences with backend functionality.',
    },
    {
      title: 'Backend Engineering',
      description: 'Building structured APIs and maintainable server-side applications.',
    },
    {
      title: 'Continuous Learning',
      description: 'Exploring new technologies and improving software engineering practices.',
    },
  ] as FocusArea[],
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Software Engineering Intern',
    company: 'DNT Group | AMZ Company',
    period: '07/2026 – Present',
    description: 'Contributing to GovTech enterprise solutions including the Municipal Wi-Fi Captive Portal for Hai Phong City. Building modular Spring Boot 3 backends, citizen session lifecycle management, gateway AP monitoring, and accessible mobile-first frontend interfaces.',
  },
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'campushub-microservice',
    title: 'CampusHub — Smart Locker & P2P Marketplace',
    subtitle: 'Enterprise-grade Microservices Platform with Clean Architecture',
    category: 'Microservices',
    isFeatured: true,
    description:
      'A distributed campus marketplace system integrated with smart locker IoT handovers, featuring asynchronous event-driven communications, multi-schema database segregation, and automated payment gateways.',
    highlights: [
      'Architected 7 autonomous microservices following strict 4-layer Clean Architecture (Domain, Application, Infrastructure, Presentation)',
      'Spring Cloud Gateway with reactive JWT authentication, Netflix Eureka Discovery, and OpenFeign inter-service communication',
      'Asynchronous Event-Driven broker using RabbitMQ for order fulfillment, locker unlocking triggers, and automated notification workers',
      'Redis in-memory caching for distributed rate limiting, JWT token blacklisting, and payment idempotency protection',
      'AES-GCM encryption for locker PINs, PayOS VietQR payment webhook verification, and OpenStreetMap interactive station locator',
    ],
    tags: [
      'Java 17',
      'Spring Boot 3',
      'Spring Cloud',
      'RabbitMQ',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Clean Architecture',
      'PayOS VietQR',
      'React 19',
    ],
    githubUrl: 'https://github.com/canhhocit/CampusHub-Microservice',
    architecture:
      'Client (React 19) → API Gateway (8080) → Eureka Registry (8761) → [Identity, Product, Locker, Order, Payment, Media, Notification] → PostgreSQL (5 schemas) + RabbitMQ + Redis',
    metrics: ['7 microservices', '5 PostgreSQL schemas', 'RabbitMQ event workflows', 'Redis caching & protection'],
    problem: 'A campus marketplace needs coordinated locker handovers, order payments, identity, notifications, and media workflows without coupling independent product domains.',
    solution: 'The platform separates identity, catalog, locker, order, payment, media, and notification capabilities behind a Spring Cloud gateway, with asynchronous RabbitMQ workflows and Redis-backed rate limiting and idempotency protection.',
    architectureNodes: ['React 19 Client', 'Spring Cloud Gateway', 'Eureka Registry', '7 Domain Services', 'PostgreSQL Schemas', 'RabbitMQ + Redis'],
    learnings: ['Keep service boundaries aligned with business domains.', 'Use asynchronous events for multi-service workflows.', 'Protect external payment callbacks with idempotency checks.', 'Separate configuration and infrastructure concerns across services.'],
  },
  {
    id: 'wifi-captive-portal',
    title: 'GovTech Municipal Wi-Fi Captive Portal',
    subtitle: 'Citizen Network Access & AP Gateway Management System',
    category: 'Enterprise / GovTech',
    isFeatured: true,
    description:
      'A municipal network access and device management solution built for cultural centers and public facilities in Hai Phong City, focusing on security, resilient network handovers, and compliance.',
    highlights: [
      'Engineered modular backend services using Spring Boot 3 and Spring Security 6 for session token lifecycles and MAC/IP validation',
      'Mobile-first responsive captive login interface compliant with WCAG 2.2 AA accessibility standards (375px–430px viewport targeting)',
      'Real-time Gateway AP device health tracking, heartbeat monitoring, and automated offline network fallback handlers',
      'Centralized admin dashboard for municipal administrators to monitor active sessions, device usage, and audit access logs',
    ],
    tags: [
      'Spring Boot 3',
      'Spring Security 6',
      'GovTech',
      'Modular Monolith',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'WCAG 2.2 AA',
    ],
    metrics: ['Spring Boot 3 modular services', 'Gateway AP health monitoring', 'Mobile-first 375–430px flow', 'WCAG 2.2 AA target'],
    problem: 'Municipal public facilities need secure, accessible, and resilient network access while administrators must monitor gateways, sessions, and device activity.',
    solution: 'A modular Spring Boot backend manages authentication and session lifecycles; a React captive interface provides the citizen flow while a gateway monitoring layer tracks AP health and network fallback behavior.',
    architectureNodes: ['Citizen Device', 'React Captive Portal', 'Spring Security Backend', 'Gateway / AP Network', 'Session & Audit Data'],
    learnings: ['Session lifecycle validation is as important as the login screen.', 'Health telemetry should degrade gracefully when a gateway is offline.', 'Mobile-first accessibility must be tested in the target viewport.', 'Municipal workflows require clear audit and administrative visibility.'],
  },
  {
    id: 'learninghub-lms',
    title: 'LearningHub — Modular Monolith University LMS',
    subtitle: 'Comprehensive Learning Management & Academic Training Platform',
    category: 'Modular Monolith / EdTech',
    isFeatured: true,
    description:
      'An enterprise-grade University Learning Management System (LMS) architected with a strict Modular Monolith structure. Manages full academic training lifecycles including course syllabi, attendance thresholds, automated quiz grading, and credit registration.',
    highlights: [
      'Engineered 8 decoupled domain modules (user, academic, assessment, quiz, grading, attendance, registration, notification) maintaining strict bounded contexts',
      'Automated attendance enforcement with automated exam ban alerts when exceeding absent ratios (>20%)',
      'Dynamic quiz engine supporting question banks, timed test sessions, and automated instant grading calculation for GPA/CPA transcripts',
      'Database schema versioning and zero-downtime migrations managed with Flyway across PostgreSQL environments',
      'Asynchronous notification dispatchers via Brevo SMTP and cloud document/video storage integrated with Cloudinary',
    ],
    tags: [
      'Java 17',
      'Spring Boot 3',
      'Modular Monolith',
      'PostgreSQL',
      'Flyway',
      'Spring Security',
      'JWT',
      'Docker',
      'Cloudinary',
      'React',
    ],
    githubUrl: 'https://github.com/canhhocit/LMS-backend',
    architecture:
      'Client (React + Flutter) → Spring Boot Modular Monolith (8 Business Domain Modules) → PostgreSQL 16 + Flyway + Cloudinary + Brevo Mailer',
    metrics: ['8 domain modules', 'Automated attendance checks', 'Timed quiz engine', 'Flyway schema migrations'],
    problem: 'A university LMS must coordinate academic structures, attendance, quizzes, grading, registration, notifications, and documents without losing consistency across modules.',
    solution: 'LearningHub uses a modular monolith with strict domain boundaries, PostgreSQL persistence, Flyway migrations, external document and mail integrations, and a shared React and Flutter client strategy.',
    architectureNodes: ['React + Flutter Clients', 'Spring Boot Modular Monolith', '8 Domain Modules', 'PostgreSQL + Flyway', 'Cloudinary + Brevo'],
    learnings: ['A modular monolith can provide clean boundaries without distributed-system overhead.', 'Business rules such as attendance thresholds should live inside the academic domain.', 'Quiz grading and transcript calculation require deterministic domain logic.', 'Schema migrations need versioned, repeatable operational discipline.'],
  },
]

export interface SupportTier {
  id: string
  name: string
  icon: string
  price: string
  amount: number
  description: string
  caffeineGain: number
  badge?: string
}

export const SUPPORT_DATA = {
  title: 'Buy Me a Coffee',
  englishTitle: 'Caffeine Dependency Injection Protocol',
  subtitle:
    'Every cup fuels 500 lines of clean Spring Boot code and late-night production debugging.',
  accountHolder: 'PHAM HUU CANH',
  bankName: 'MBBank (Military Commercial Joint Stock Bank)',
  accountNumber: '26061122334455',
  defaultSyntax: 'NUOI CANH',
  qrImagePath: '/myqr.jpg',
  initialCaffeineLevel: 68,
  tiers: [
    {
      id: 'coffee',
      name: 'Iced Coffee',
      icon: 'Coffee',
      price: '15,000 VND',
      amount: 15000,
      description: 'Enough fuel for 500 lines of clean Spring Boot code.',
      caffeineGain: 10,
      badge: 'Most Popular',
    },
    {
      id: 'milktea',
      name: 'Milk Tea',
      icon: 'Milk Tea',
      price: '35,000 VND',
      amount: 35000,
      description: 'Boosts focus by 200% when debugging Microservices.',
      caffeineGain: 25,
      badge: 'Sweet Boost',
    },
    {
      id: 'pho',
      name: 'Beef Pho Bowl',
      icon: 'Meal',
      price: '50,000 VND',
      amount: 50000,
      description: 'Saves the dev during a 2 AM production hotfix.',
      caffeineGain: 40,
      badge: 'Night Owl',
    },
    {
      id: 'angel',
      name: 'Angel Sponsor',
      icon: 'Sponsor',
      price: 'Custom',
      amount: 100000,
      description: 'Angel backing for my 2027 Engineering Capstone.',
      caffeineGain: 100,
      badge: 'VIP Sponsor',
    },
  ] as SupportTier[],
}

export interface LanguageItem {
  name: string
  level: 'Core' | 'Proficient' | 'Familiar'
  category: 'primary' | 'secondary'
}

export const PROGRAMMING_LANGUAGES: LanguageItem[] = [
  { name: 'Java', level: 'Core', category: 'primary' },
  { name: 'TypeScript', level: 'Core', category: 'primary' },
  { name: 'JavaScript', level: 'Core', category: 'primary' },
  { name: 'C / C++', level: 'Familiar', category: 'secondary' },
  { name: 'Python', level: 'Familiar', category: 'secondary' },
  { name: 'Dart', level: 'Familiar', category: 'secondary' },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Backend',
    skills: ['Java', 'Spring Boot', 'REST APIs'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Database & Caching',
    skills: ['MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'Integrations & Cloud APIs',
    skills: ['payOS', 'Cloudinary', 'Resend', 'Brevo', 'Google Drive API'],
  },
  {
    name: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'Docker', 'Postman'],
  },
  {
    name: 'Additional Interests',
    skills: ['System Design', 'Cloud & Deployment', 'AI Integration'],
  },
]

export const CAREER_FOCUS_DATA = {
  heading: "What I'm Working Toward",
  content:
    'My goal is to grow into a well-rounded Full-Stack Developer who can contribute across the software development lifecycle — from understanding requirements and designing maintainable solutions to implementing features, integrating systems, and supporting deployment.',
  sdlcSteps: [
    {
      step: '01',
      title: 'Requirements',
      description: 'Understanding functional scope & user needs',
    },
    {
      step: '02',
      title: 'Design',
      description: 'Architecting clean APIs & data models',
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Writing maintainable frontend & backend code',
    },
    {
      step: '04',
      title: 'Integration',
      description: 'Connecting services, testing & validation',
    },
    {
      step: '05',
      title: 'Deployment',
      description: 'Supporting reliable delivery & monitoring',
    },
  ] as SdlcStep[],
}

export const CONTACT_DATA = {
  heading: "Let's Connect",
  text: "I'm always interested in connecting with developers, learning from new challenges, and exploring opportunities to build useful software.",
  email: 'canhhuu26@gmail.com',
  github: 'https://github.com/canhhocit',
  linkedin: 'https://www.linkedin.com/in/c%E1%BA%A3nh-ph%E1%BA%A1m-bb67ab3a7/',
}
