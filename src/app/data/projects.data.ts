import type { Project } from '../models/content.models';

/**
 * The manifest is intentionally conservative. A project is visible only when its
 * status is changed to `published` or `public-summary-only` after approval.
 */
export const projects: readonly Project[] = [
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
    details: [
      'Two-sided marketplace platform: customers post tasks, service providers (taskers) respond with quotes. Distinct user journeys for each side with separate registration flows and dashboards.',
      'Key features: step-by-step task creation with form validation and conditional logic (e.g., showing additional fields based on task category), tasker registration with profile management, service discovery by city and category with filtering.',
      'Technical implementation: Vue 3 with Nuxt 4 for server-side rendering and SEO. TypeScript throughout for type safety. i18n module for multi-language support with locale-based routing. Component-driven architecture with reusable form and list components.',
      'Project status: codebase complete but not deployed to production. Repository available for code review. Demonstrates full-stack marketplace architecture, multi-step form handling, and internationalization patterns.',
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
    details: [
      'SaaS platform where each restaurant is a tenant with isolated data, custom subdomain (e.g., restaurant.platform.com), and branded UI. Built on Angular frontend with NestJS backend and MongoDB database.',
      'Multi-tenant architecture: tenant identification via subdomain routing, data isolation at the database level, shared codebase serving multiple restaurants. Each tenant has independent menu, events, reservations, and branding configuration.',
      'Key features: dynamic menu system with categories and item availability, event management with date/time/capacity, table reservation system with time slot management and conflict detection, admin dashboard for content updates and booking control.',
      'White-label theming: configurable colors, logos, fonts, and layout per tenant. Stripe integration for payment processing. JWT authentication with role-based access control for admin and staff users.',
      'Project status: fully functional but not deployed. Repository available for code review. Demonstrates SaaS architecture patterns including multi-tenancy, white-labeling, and subscription management.',
    ],
  },
];

export const publicProjects = projects.filter(
  ({ publicationStatus }) =>
    publicationStatus === 'published' || publicationStatus === 'public-summary-only',
);
