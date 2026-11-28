import type { ExpertiseArea, ExperienceItem } from '../models/content.models';

export const profile = {
  name: 'Vitalii Napastiuk',
  title: 'Senior Software Engineer',
  location: 'Rome, Italy',
  email: 'vit.napastiuk@gmail.com',
  resumeUrl: '/Vitalii_Napastiuk_Full_Stack_CV.pdf',
  github: 'https://github.com/vitNapastiuk98',
  linkedin: 'https://www.linkedin.com/in/vnapastiuk/',
  medium: 'https://medium.com/@vit.napastiuk',
  availability: 'Open to fully remote senior engineering opportunities and B2B contracts.',
} as const;

export const expertiseAreas: readonly ExpertiseArea[] = [
  {
    index: '01',
    title: 'AI & Agentic Product Engineering',
    shortTitle: 'AI products',
    description:
      'RAG pipelines, agentic workflows, and generative UI — systems where AI proposes actions and humans stay in control through validation and approval boundaries. I design schema-driven interfaces that adapt to context, with structured outputs that prevent hallucination and keep business logic safe.',
    capabilities: [
      'Applied AI',
      'Agentic Workflows',
      'RAG',
      'OpenAI',
      'Tool Calling',
      'Generative UI',
      'Structured Outputs',
      'AI Enablement',
    ],
  },
  {
    index: '02',
    title: 'Full-Stack & Software Architecture',
    shortTitle: 'Full-stack',
    description:
      'End-to-end product development across backend services and APIs. I build REST and WebSocket services, design multi-tenant architectures with authentication and database integration, and work across Node.js/NestJS, C#/.NET, and Kotlin — the services that frontend applications depend on.',
    capabilities: [
      'Node.js / NestJS',
      'C#/.NET',
      'Kotlin',
      'REST & WebSocket APIs',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'Software Architecture',
    ],
  },
  {
    index: '03',
    title: 'Frontend Architecture & Design Systems',
    shortTitle: 'Frontend',
    description:
      'Scalable frontend applications and shared component libraries built to scale across hundreds of projects. I design framework-agnostic systems with reactive state management, optimize for performance and accessibility, and work across Angular, React, Vue.js, and Web Components — building systems other teams can build on.',
    capabilities: [
      'TypeScript / JavaScript',
      'Angular',
      'React',
      'Vue.js',
      'Lit / Web Components',
      'Design Systems',
      'Reactive Programming',
      'Performance & Accessibility',
    ],
  },
  {
    index: '04',
    title: 'Real-Time Systems & Computer Vision',
    shortTitle: 'Real-time systems',
    description:
      'Real-time communication platforms, computer vision tracking, and native applications. I build WebRTC collaboration systems with session recovery, implement C++/OpenCV visual tracking and feature detection, and develop native Android apps — the infrastructure that keeps complex systems running reliably.',
    capabilities: [
      'C++ / OpenCV',
      'Computer Vision',
      'SIFT',
      'WebRTC',
      'OpenVidu / Kurento',
      'Azure Communication Services',
      'SignalR',
      'Android / Kotlin',
    ],
  },
];

export const experience: readonly ExperienceItem[] = [
  {
    organization: 'Minsait / Indra — INPS',
    role: 'Senior Frontend Engineer · AI Ambassador',
    period: 'May 2023 – Present',
    description: 'GovTech / Public Sector',
    responsibilities: [
      'Led a team of 5 frontend engineers across multiple projects, coordinating development, code reviews, and mentoring. Reduced delivery cycle times by 25% through better task allocation and faster resolution of bottlenecks.',
      'Drive AI adoption by training developers and creating reusable AI agent skills for coding, testing, and legacy modernization, reaching 80% active adoption across 3 engineering teams.',
      'Architected and developed Angular and TypeScript applications serving millions of users daily, including complex workflows, reactive state management, and backend integrations. Optimized Core Web Vitals (LCP, INP, CLS), achieved Lighthouse performance scores of 95+ and accessibility scores of 100 on audited pages, and developed interfaces tested against WCAG 2.1 AA criteria.',
      "Contributed to Sirio, INPS's shared Angular and Lit/Web Component libraries, used across 400+ projects.",
      'Led frontend development of a real-time video consultation platform with Azure Communication Services and SignalR. Built screen sharing, background replacement, device management, Picture-in-Picture, and reconnection. Added Application Insights telemetry, reducing bug diagnosis and resolution time by 75%.',
      'Contributed to C#/.NET backend development alongside frontend delivery, working on API integrations and business logic for public-sector services.',
    ],
    highlights: [
      'Led team of 5 engineers',
      '25% faster delivery cycles',
      '80% AI adoption across 3 teams',
      'Lighthouse performance 95+',
      'Accessibility score 100',
      'Component libraries used in 400+ projects',
      '75% faster bug diagnosis',
    ],
  },
  {
    organization: 'CSI Works',
    role: 'Senior Product Engineer / Frontend Architect (concurrent contract)',
    period: '2026 – Sep 2026',
    description: 'AI SaaS / Retail Technology',
    responsibilities: [
      'Architected the frontend of HeyVista.ai, an AI-powered SaaS platform combining RAG-based assistants with agentic workflows. Built a schema-driven generative UI supporting 10 interactive content types, letting AI compose task-specific interfaces with charts, tables, cards, and actionable controls.',
      'Designed an adaptive agentic UX architecture with structured JSON responses, local UI state, and confirmation-driven interactions. Defined 5 business action categories and 20 documented AI interaction scenarios across inventory, sales, pricing, and decision support.',
      'Architected a modular Angular component system with shared core functionality, using Angular Elements to package independent, composable AI-powered modules as framework-agnostic Web Components. Enabled website integration via HTML and JavaScript snippets, reducing integration effort by 90%.',
      'Developed features across 15 Clover-integrated POS and SaaS products with Angular, React, and TypeScript. Improved Lighthouse accessibility to 95+, cut page load times by 30% and user interactions by 20%, and resolved 40+ UI and integration bugs.',
      'Contributed to Kotlin backend development for CSI Works products, working on API design and business logic implementation.',
    ],
    highlights: [
      '10 interactive content types',
      '5 business action categories',
      '20 AI interaction scenarios',
      '90% reduction in integration effort',
      'Lighthouse accessibility 95+',
      '30% faster page loads',
      '20% reduction in user interactions',
      '40+ bugs resolved',
    ],
  },
  {
    organization: 'Transtec Services — Brochesia',
    role: 'Senior Full Stack Developer',
    period: 'September 2020 – May 2023',
    description: 'Industrial AR / Clinical Technology',
    responsibilities: [
      'Developed an industrial AR remote-assistance platform spanning Angular/React web apps and native Kotlin smart-glass apps. Built organization, permissions, device, and licensing features supporting approximately 100 client organizations.',
      'Independently built a digital workflow platform end-to-end, including a graph-based editor with branching and loops, backend services, and native Android app. Reduced workflow configuration time by 50%; enabled offline execution with Realm and bidirectional synchronization.',
      'Built real-time WebRTC, OpenVidu, and Kurento collaboration, video streaming, session management, and authentication. Reduced session initialization time by 40% and connection failures by 30%.',
      'Implemented C++/OpenCV SIFT visual anchoring to retain AR annotations on tracked objects. Achieved 90% object re-detection accuracy after objects left and re-entered the view; implemented real-time face obscuring using C++ and computer vision algorithms.',
      'Developed Node.js services, REST/WebSocket APIs, SSO and database integrations. Automated file transfers, reducing manual handling by 80%. Managed Dockerized media-processing services, reducing downtime by 10%.',
      'Advanced to technical leadership within approximately one year: code reviews, interviews with 10+ candidates, mentoring 3 developers, and coordination across frontend, backend, and Android teams.',
    ],
    highlights: [
      '~100 client organizations',
      '50% faster workflow configuration',
      '40% faster session initialization',
      '30% fewer connection failures',
      '90% object re-detection accuracy',
      '80% reduction in manual handling',
      '10% reduced downtime',
      'Mentored 3 developers',
    ],
  },
];
