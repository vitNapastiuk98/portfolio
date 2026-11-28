import type { Project } from '../models/content.models';

/**
 * The manifest is intentionally conservative. A project is visible only when its
 * status is changed to `published` or `public-summary-only` after approval.
 */
export const projects: readonly Project[] = [
  {
    slug: 'interviewforge',
    title: 'InterviewForge',
    category: 'Developer Tools / Interview Preparation',
    organization: 'Independent',
    featured: false,
    summary:
      'Local-first interview preparation app for frontend engineers. AI-powered question generation, coding practice in sandboxed environments, system design with Mermaid diagrams, mock interviews, and cover letter generation that learns from your successful applications - all running locally with Ollama, no cloud required.',
    contributions: [
      'Local AI integration with Ollama for question generation, code review, and cover letter writing',
      'Sandboxed code execution in browser workers and iframes for security',
      'Spaced repetition review system with mastery tracking',
      'Mock interview generator with configurable duration and difficulty',
      'Cover letter generation that learns from your successful applications',
      'Job application management with feedback tracking',
      'PDF parsing for CV analysis and situational question generation',
    ],
    publicationStatus: 'public-summary-only',
    ownership: 'independent',
    url: 'https://github.com/vitNapastiuk98/interviewForge',
    technologies: [
      'React 19',
      'TypeScript',
      'NestJS',
      'TypeORM',
      'SQLite',
      'CodeMirror 6',
      'Ollama',
      'Vite',
      'Zod',
      'Mermaid',
    ],
    relatedCaseStudies: [
      {
        label: 'AI Agents for Retail and E-commerce',
        path: '/case-studies/ai-product-engineering',
      },
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
    ],
    details: [
      'Built InterviewForge because I was tired of cloud-based interview prep tools that require API keys, store your code on their servers, and charge monthly fees. This runs entirely on your machine: React 19 frontend, NestJS backend with TypeORM and SQLite, and Ollama for local LLM inference.',
      'The app generates interview questions using local AI models (Qwen, Llama, etc.), then evaluates your answers with rubric-based feedback. For coding practice, you write JavaScript/DOM/React code in CodeMirror, execute it in a sandboxed browser worker with a 3-second timeout, and get AI-generated code reviews with line-by-line comments.',
      "The cover letter feature is what makes it special: when you apply for jobs, you track which applications were successful. The AI learns from your winning cover letters and uses them as examples when generating new ones. It's like having a career coach that remembers what worked for you.",
      'Security was a major concern: code execution happens in isolated browser workers and sandboxed iframes. The backend binds to localhost only, never exposes Ollama directly to the browser, and all data stays in ~/.interviewforge. No telemetry, no cloud, no accounts.',
      'Technical stack: React 19 with Vite for frontend, NestJS 12 backend with TypeORM and better-sqlite3 for persistence, CodeMirror 6 for code editing, Zod for runtime validation, DOMPurify for XSS prevention, and pdfjs-dist for CV parsing. Testing with Vitest (unit/integration) and Playwright (e2e).',
      "The app demonstrates full-stack TypeScript development, local AI integration, secure code execution patterns, and privacy-first architecture. It's a tool I built for myself and now use daily for interview prep.",
    ],
  },
  {
    slug: 'ts-reactivity-engine',
    title: 'TypeScript Reactivity Engine',
    category: 'Runtime Architecture / TypeScript',
    organization: 'Independent / Open Source',
    featured: true,
    summary:
      'Zero-dependency reactivity engine implementing signals, effects, computed values, and push-pull evaluation. Four implementation levels show progressive complexity from naive push to glitch-free execution.',
    contributions: [
      'Automatic dependency tracking via global context',
      'Batched updates preventing redundant computations',
      'Push-pull hybrid for lazy evaluation',
      'Owner pattern with automatic cleanup',
      'Cycle detection protecting against infinite loops',
    ],
    publicationStatus: 'published',
    ownership: 'independent',
    url: 'https://github.com/vitNapastiuk98/ts-reactivity-engine',
    technologies: ['TypeScript', 'Signals', 'Computed values', 'Effects', 'Linked signals'],
    relatedCaseStudies: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'AI Agents for Retail and E-commerce',
        path: '/case-studies/ai-product-engineering',
      },
    ],
    details: [
      'Built to understand framework internals by implementing fine-grained reactivity from scratch. No framework dependencies — demonstrates what happens underneath Angular Signals, Vue Refs, and Solid primitives.',
      'Implementation: signals track consumers, computed values cache results until dependencies change, effects run when tracked values update. Batching groups multiple writes into single updates. Push-pull architecture marks dependents as dirty but evaluates only when read.',
      'Four levels: (1) naive push model with global context, (2) batching and cleanup for consistency, (3) push-pull for lazy evaluation, (4) advanced primitives with ownership and cycle detection.',
      'Educational value: inspect dependency graphs, observe update cycles, experiment with cleanup. Code shows the trade-offs between eager vs lazy evaluation, push vs pull updates, and automatic vs manual disposal.',
    ],
  },
  {
    slug: 'visual-kapital',
    title: 'Visual Kapital',
    url: 'https://github.com/KenAli77/VisualKapital',
    demoUrl: 'https://www.youtube.com/watch?v=8PpHj_BgPuM',
    category: 'Mobile / Fintech',
    organization: 'Independent product / Android release',
    featured: true,
    summary:
      'Personal asset tracking app tracking stocks, crypto, real estate across multiple accounts. Shipped on Google Play Store with RevenueCat subscription monetization and offline-first Room database.',
    contributions: [
      'Real-time financial dashboards aggregating multiple data sources',
      'External API integrations for market data and account synchronization',
      'Subscription system with free tier and premium analytics',
      'Portfolio analysis with performance tracking and asset allocation',
      'Offline-first architecture with Room database and Ktor API calls',
    ],
    publicationStatus: 'public-summary-only',
    ownership: 'hackathon',
    technologies: ['Kotlin Multiplatform', 'Compose', 'Room', 'Ktor', 'RevenueCat'],
    relatedCaseStudies: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'AR Remote Assistance for Field Technicians',
        path: '/case-studies/computer-vision',
      },
    ],
    details: [
      'Mobile app for tracking personal assets: stocks, crypto, real estate, bank accounts. Users see consolidated financial position across all holdings in a single dashboard.',
      'Technical implementation: Kotlin Multiplatform codebase with Compose UI. Room database provides offline-first data access with local persistence. Ktor handles API calls to external financial data providers for real-time market data.',
      'Monetization via RevenueCat: free tier with basic tracking and limited accounts; premium unlocks advanced analytics, unlimited accounts, and portfolio performance metrics. Subscription management handled entirely through RevenueCat SDK.',
      'Shipped to Google Play Store with real users and recurring revenue. Moved beyond prototype to production app with subscription monetization and active maintenance.',
    ],
  },
  {
    slug: 'task-around-website',
    title: 'TaskAround Website',
    category: 'Web / Local Marketplace',
    organization: 'TaskAround / Algonova repository',
    summary:
      'Two-sided marketplace for local services. Multi-step task creation wizard, service provider profiles with ratings, city-based service discovery, and i18n support. Built with Nuxt 4 SSR.',
    contributions: [
      'Multi-step task creation wizard with validation and conditional fields',
      'Service provider profiles with ratings, availability, and portfolio',
      'City and category-based service discovery with SEO-optimized pages',
      'Internationalization (i18n) supporting multiple languages and locales',
      'Nuxt SSR for SEO and fast initial page loads',
    ],
    publicationStatus: 'public-summary-only',
    ownership: 'independent',
    url: 'https://github.com/algonova-io/taskaround_website2.0',
    technologies: ['Vue 3', 'Nuxt 4', 'TypeScript', 'Internationalization'],
    relatedCaseStudies: [
      {
        label: 'Grant and benefit application platform',
        path: '/case-studies/workflow-architecture',
      },
    ],
    details: [
      'I built this because I wanted to understand how two-sided marketplaces work. Airbnb, Uber, Fiverr - they all connect people who need something with people who can provide it. But building one from scratch is harder than it looks.',
      "The hard part: conditional forms. A customer posting a task needs different fields depending on what they're asking for. A plumber needs to know the problem type and urgency. A cleaner needs to know the space size and frequency. I built a form engine that shows/hides fields based on previous answers. When a tasker fills out their profile, the form adapts to show relevant skills and availability.",
      "The technical challenge was making it work offline. Service providers might be in areas with bad connectivity. I used Nuxt 4's server-side rendering for fast initial loads, but the app needs to work even when the network drops. I implemented optimistic UI updates: when a user submits a form, it immediately shows success, then syncs with the server in the background.",
      "What I learned: marketplaces are all about trust. Reviews, ratings, verification - these aren't just features, they're the foundation. Without them, nobody trusts the platform. I spent more time on the trust features than on the core marketplace logic, and that was the right call.",
    ],
  },
  {
    slug: 'white-label-restaurant',
    title: 'White-label Restaurant Platform',
    category: 'SaaS / Restaurant Operations',
    organization: 'Independent',
    summary:
      'Multi-tenant SaaS platform for restaurant management. Each tenant gets a branded website with custom menu, events, and reservations. Admin dashboard for content management and booking control.',
    contributions: [
      'Multi-tenant architecture with per-tenant subdomain routing and data isolation',
      'Dynamic menu system with categories, items, pricing, and availability toggles',
      'Event creation and management with date/time selection and capacity limits',
      'Table reservation system with time slot management and conflict prevention',
      'Admin dashboard for content management, booking control, and tenant settings',
      'White-label theming system with configurable colors, logos, and branding',
    ],
    publicationStatus: 'public-summary-only',
    ownership: 'independent',
    url: 'https://github.com/vitNapastiuk98/whitelabelRestaurant',
    technologies: ['Angular', 'NestJS', 'MongoDB', 'Stripe', 'JWT'],
    relatedCaseStudies: [
      {
        label: 'INPS Personal Portal Serving Millions of Users',
        path: '/case-studies/angular-enterprise-architecture',
      },
    ],
    details: [
      "I built this because I wanted to understand multi-tenant SaaS architecture. When you run a restaurant platform, you can't build a separate app for each restaurant. You need one codebase that serves many tenants, with each tenant seeing only their own data.",
      "The hard part: data isolation. If tenant A logs in, they can't see tenant B's menus, reservations, or customer data. I used MongoDB with a tenant ID on every document, plus middleware that injects the tenant context into every request. This way, the business logic doesn't need to know about multi-tenancy - it just operates on \"the current tenant's data.\"",
      "The other hard part: theming. Each restaurant wants its own colors, logo, and layout. I built a theming system where tenants can upload their logo, choose colors, and customize the layout. The frontend loads these settings on startup and applies them globally. It's not just CSS variables - the entire UI adapts based on the tenant's configuration.",
      "What I learned: multi-tenant systems are all about boundaries. Every query, every mutation, every API call needs to respect tenant boundaries. One bug in the middleware could expose data across tenants. I wrote extensive tests to verify isolation, and even then, I found edge cases where the tenant context wasn't properly propagated.",
    ],
  },
];

export const publicProjects = projects.filter(
  ({ publicationStatus }) =>
    publicationStatus === 'published' || publicationStatus === 'public-summary-only',
);
