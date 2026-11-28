import type { StudyContent } from '../models/study.models';

export const projectStudies: Readonly<Record<string, StudyContent>> = {
  'ts-reactivity-engine': {
    lead: 'I built this zero-dependency TypeScript runtime to study how signals, computed values, and effects work beneath a framework. Four implementations develop dependency cleanup, lazy evaluation, batching, ownership, and cycle detection, with source code available for each stage.',
    scopeNote:
      'An experimental runtime with runnable examples. Scheduling, error recovery and nested disposal still need broader automated coverage.',
    sections: [
      {
        id: 'changing-dependencies',
        label: 'Dependencies',
        title: 'Subscriptions must follow the current branch',
        paragraphs: [
          'A reactive computation can read a different set of signals after a condition changes. Keeping every previous subscription causes obsolete branches to continue triggering work.',
          'I gave each reactive node a set of sources and observers. Before reevaluation, cleanupNode removes its previous subscriptions; reads under activeContext then collect the dependencies used by the new execution. I chose to rebuild that set so inactive branches stop receiving updates.',
          'Rebuilding dependencies adds bookkeeping to each evaluation. It makes dynamic branches inspectable, but cleanup and dependency collection must remain correct when user code throws.',
        ],
      },
      {
        id: 'consistent-updates',
        label: 'Scheduling',
        title: 'Separate invalidation, evaluation and effect scheduling',
        paragraphs: [
          'Immediate propagation through a diamond-shaped graph can expose partially updated derived values. Multiple writes belonging to one operation can also trigger repeated observations.',
          'I introduced CLEAN, CHECK and DIRTY states and made computed values evaluate on demand. For grouped writes, I track batch nesting and collect pending effects in a Set, flushing them when the outermost batch finishes.',
          'Batching reduces repeated effect runs, but makes execution order more complicated. Cached values and queued effects have to stay consistent when computations throw or trigger further writes.',
        ],
      },
      {
        id: 'runtime-boundaries',
        label: 'Lifecycle',
        title: 'Detect feedback loops and dispose of subscriptions',
        paragraphs: [
          'A computation that reads and writes the same dependency can reenter itself. Long-lived subscriptions also need a way to stop reacting when the operation that created them ends.',
          'I added an execution stack to detect reentry and throw a cycle error. Effects return a disposer, and createRoot establishes an ownership context with cleanup callbacks. I used separate examples to explore cycles, disposal and custom equality.',
          'Nested ownership remains experimental. The root and effect cleanup paths need broader regression coverage before they can be relied on to dispose of every nested subscription.',
        ],
      },
      {
        id: 'equality',
        label: 'Equality',
        title: 'Choose when a value counts as changed',
        paragraphs: [
          'An array or object can be replaced by an equivalent value. Notifying every consumer would repeat work even when the application considers the value unchanged.',
          'I made equality configurable for signals and computed values, using Object.is by default. I also added linkedSignal to explore a value that can be overridden locally and recomputed when its source changes.',
          'Custom comparison adds work to each update. If it ignores a field that matters to a consumer, it can suppress a necessary notification; deep comparison is useful only when that cost and behavior fit the data.',
        ],
      },
    ],
    flow: {
      title: 'From write to observation',
      steps: [
        {
          title: 'Read',
          detail: 'An active computation reads signals and establishes its dependencies.',
        },
        {
          title: 'Invalidate',
          detail: 'A write marks dependent work as needing another evaluation.',
        },
        {
          title: 'Coordinate',
          detail: 'Batching and lazy evaluation coordinate when dependent work becomes current.',
        },
        {
          title: 'Observe',
          detail: 'Effects consume updated values; ownership gives that work a cleanup boundary.',
        },
      ],
    },
    references: [
      {
        label: 'Runtime implementation',
        url: 'https://github.com/vitNapastiuk98/ts-reactivity-engine/blob/15d125f6a5c3828be8099e497b3daebcc69d0d0e/src/4-complete.ts',
      },
      {
        label: 'Executable cycle, disposal and equality examples',
        url: 'https://github.com/vitNapastiuk98/ts-reactivity-engine/blob/15d125f6a5c3828be8099e497b3daebcc69d0d0e/examples/4-demo.ts',
      },
      {
        label: 'MDN — Object.is equality semantics',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is',
      },
      {
        label: 'TypeScript — generic contracts',
        url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
      },
    ],
  },
  'visual-kapital': {
    lead: 'Visual Kapital is a personal asset-tracking application built with Kotlin Multiplatform and shipped on Android. It combines financial dashboards, stored holdings, market data and subscriptions, with shared Kotlin code for caching, UI state and portfolio calculations.',
    scopeNote:
      'Released on Android. The repository also contains iOS source; portfolio calculations use approximations described below.',
    sections: [
      {
        id: 'shared-mobile-core',
        label: 'Shared code',
        title: 'Share Kotlin code and isolate platform setup',
        paragraphs: [
          'Portfolio data, presentation and subscription behavior should not diverge between platform implementations. Database builders and HTTP engines still depend on the target environment.',
          'I worked within the shared Kotlin Multiplatform and Compose application, where commonMain holds reusable code and Koin connects repositories, Room, Ktor and ViewModels. Platform-specific database builders and HTTP engines stay in their respective source sets.',
          'Database builders, HTTP engines and application entry points still need platform-specific setup. Shared code reduces duplication while leaving those integration details in the Android and iOS source sets.',
        ],
      },
      {
        id: 'quote-cache',
        label: 'Quote caching',
        title: 'Cache quotes and refresh stale symbols',
        paragraphs: [
          'A dashboard needs market prices alongside locally stored holdings. Fetching every quote on every read increases network dependence, while treating cached values as permanently current misrepresents freshness.',
          'My integration work used FinancialRepository to coordinate remote prices and Room data. The batch path reuses fresh cached symbols, fetches stale or missing ones and stores the returned quotes with timestamps, reducing repeated requests for the dashboard.',
          'The batch path uses a five-hour cutoff; the single-quote path accepts a same-day cache entry. Those different policies affect the age of prices shown in different views and need to be considered when interpreting a valuation.',
        ],
      },
      {
        id: 'portfolio-state',
        label: 'Dashboard state',
        title: 'Derive dashboard totals from holdings and quotes',
        paragraphs: [
          'Portfolio positions and external quotes have different lifecycles. Recomputing totals independently in each composable would scatter valuation rules and create inconsistent views.',
          'For the financial dashboard, I worked with HomeViewModel to collect portfolio changes through Flow, load quotes and derive rows, totals and category distribution. HomeUiState carries the result into Compose; missing quotes fall back to the holding’s purchase price.',
          'Falling back to purchase price keeps the holding visible when a quote is missing, but the resulting total is not a current market valuation. The distinction matters whenever the dashboard combines fresh prices with fallback values.',
        ],
      },
      {
        id: 'subscriptions',
        label: 'Subscriptions',
        title: 'Load offerings and restore premium access',
        paragraphs: [
          'Premium access depends on offerings, purchase outcomes and restored entitlements. A local button state cannot independently establish that a subscription exists.',
          'I worked on the RevenueCat subscription integration, covering offerings, package selection, customer entitlements and purchase restoration. PremiumViewModel exposes loading, errors and premium state through MutableStateFlow and maps the selected offer back to its purchasable package.',
          'The displayed purchase state has to follow provider callbacks and entitlement updates. Loading offerings, completing a purchase and restoring an existing subscription are separate flows with their own errors.',
        ],
      },
      {
        id: 'portfolio-analysis',
        label: 'Portfolio analysis',
        title: 'Calculate exposure and explain portfolio suggestions',
        paragraphs: [
          'Exposure and risk indicators combine holdings with profiles, quotes and historical prices. Keeping those calculations in one place makes their assumptions easier to follow.',
          'My work included the premium dashboard and analysis features. The ViewModel fetches data with coroutines, aggregates exposure by sector, geography and asset class, and calculates concentration and risk indicators. The rebalancing suggestions in this implementation follow explicit rules over those results.',
          'Volatility and diversification estimates use simplified formulas and fallback values. They provide a summary of the portfolio, with results that depend on the available price history and the assumptions in those calculations.',
        ],
      },
    ],
    references: [
      {
        label: 'Public product demonstration by Vitalii Napastiuk',
        url: 'https://www.youtube.com/watch?v=8PpHj_BgPuM',
      },
      {
        label: 'Financial repository — cache and remote-data coordination',
        url: 'https://github.com/KenAli77/VisualKapital/blob/4f0f6f401d3437451b690ab4e263c77d167c16a9/composeApp/src/commonMain/kotlin/com/visualmoney/app/data/repository/FinancialRepository.kt',
      },
      {
        label: 'Dashboard — observed holdings and valuation',
        url: 'https://github.com/KenAli77/VisualKapital/blob/4f0f6f401d3437451b690ab4e263c77d167c16a9/composeApp/src/commonMain/kotlin/com/visualmoney/app/home/HomeViewModel.kt',
      },
      {
        label: 'Premium implementation — subscriptions and calculations',
        url: 'https://github.com/KenAli77/VisualKapital/blob/4f0f6f401d3437451b690ab4e263c77d167c16a9/composeApp/src/commonMain/kotlin/com/visualmoney/app/premium/PremiumViewModel.kt',
      },
      {
        label: 'Kotlin — coroutine flows',
        url: 'https://kotlinlang.org/docs/flow.html',
      },
      {
        label: 'Android — Room with Kotlin Multiplatform',
        url: 'https://developer.android.com/kotlin/multiplatform/room',
      },
      {
        label: 'RevenueCat — restoring purchases',
        url: 'https://www.revenuecat.com/docs/getting-started/restoring-purchases',
      },
    ],
  },
  'task-around-website': {
    lead: 'TaskAround Website 2.0 is a Nuxt and Vue website for a local-services marketplace. My contribution covered service discovery and two separate onboarding journeys: posting a task and becoming a service provider, or Tasker.',
    scopeNote:
      'An unpublished frontend prototype. Task and provider submissions are simulated; automated tests remain on the project roadmap.',
    sections: [
      {
        id: 'nuxt-structure',
        label: 'Discovery routes',
        title: 'Use routes for city, category and provider discovery',
        paragraphs: [
          'A visitor may arrive at a city, category or individual provider rather than the homepage. If this context exists only in local component state, direct links cannot reproduce the same discovery view.',
          'I organized discovery around Nuxt routes for cities, categories and provider profiles. Shared layouts and components provide the surrounding interface, with middleware supplying city context and separate locale resources holding translations.',
          'The middleware currently recognizes one city and supplies a default. Adding cities requires extending that behavior and checking its interaction with localized routes.',
        ],
      },
      {
        id: 'task-creation',
        label: 'Task creation',
        title: 'Keep a task draft across form steps',
        paragraphs: [
          'Task details, location, schedule and contact information do not fit naturally into one short form. Splitting them across components can lose data when users move backwards.',
          'I gave the task wizard one reactive NewTask draft and used a computed selector to choose the current step. KeepAlive preserves step instances, while next-step payloads update the shared draft. I added an isSubmitting guard to prevent repeated submissions within the active flow.',
          'KeepAlive preserves step instances, so their local state must remain consistent with the parent draft. The submit handler is currently simulated; the implemented flow covers form progression and submission feedback.',
        ],
      },
      {
        id: 'tasker-onboarding',
        label: 'Provider onboarding',
        title: 'Give providers a separate onboarding flow',
        paragraphs: [
          'A customer describes a task; a provider supplies experience, motivation and service information. Forcing both journeys into the same form would produce conditional fields unrelated to one of those goals.',
          'I built a separate six-step provider wizard around a typed PartnerApplication model. Each step supplies partial updates, while shared layout, translation and progress components avoid duplicating the surrounding interface.',
          'Separate flows repeat some navigation code but keep their fields and types easier to understand. Shared layout and progress components provide reuse without coupling a customer request to a provider application.',
        ],
      },
      {
        id: 'integration-boundaries',
        label: 'API integration',
        title: 'Centralize public API access',
        paragraphs: [
          'Embedding remote endpoint construction and service setup in every discovery page would couple rendering to environment configuration and repeat request code.',
          'I kept public API calls in usePublicApi, using runtime configuration to construct endpoints and useFetch to load listings and tasks. Client plugins handle browser-specific service setup, leaving pages focused on rendering and interaction.',
          'Runtime configuration keeps deployment details out of page components. Connecting the mocked wizard submissions remains separate work from these public listing and task-fetching helpers.',
        ],
      },
    ],
    references: [
      {
        label: 'Task wizard — shared draft and simulated submission',
        url: 'https://github.com/algonova-io/taskaround_website2.0/blob/2c3363f64d228bc0053fd597b041244ece1b8d03/app/components/taskWizard/index.vue',
      },
      {
        label: 'Provider wizard — typed step updates',
        url: 'https://github.com/algonova-io/taskaround_website2.0/blob/2c3363f64d228bc0053fd597b041244ece1b8d03/app/components/becomeTaskerWizard/index.vue',
      },
      {
        label: 'City middleware — current routing scope',
        url: 'https://github.com/algonova-io/taskaround_website2.0/blob/2c3363f64d228bc0053fd597b041244ece1b8d03/app/middleware/city.global.ts',
      },
      {
        label: 'Vue — KeepAlive behavior',
        url: 'https://vuejs.org/guide/built-ins/keep-alive.html',
      },
      {
        label: 'Nuxt — routing',
        url: 'https://nuxt.com/docs/4.x/getting-started/routing',
      },
      {
        label: 'Nuxt — useFetch',
        url: 'https://nuxt.com/docs/4.x/api/composables/use-fetch',
      },
    ],
  },
  'white-label-restaurant': {
    lead: 'Restaurant operators use this platform to manage branding, menus, events and reservations. The Angular 22 website and administration dashboard share a NestJS API and MongoDB database. The implementation covers draft editing, reactive configuration and restaurant-specific access checks.',
    scopeNote:
      'The public repository includes implementation and regression tests. Production deployment and concurrent reservation handling are outside this case study.',
    sections: [
      {
        id: 'restaurant-configuration',
        label: 'Configuration',
        title: 'Keep the last valid configuration during a refresh',
        paragraphs: [
          'A failed configuration refresh should not erase the restaurant identity already displayed. A settings form also should not publish changes before the server accepts them.',
          'I used httpResource to load configuration and linkedSignal to retain the last valid value during a refresh. I update shared configuration only after a save succeeds, so an unaccepted edit does not change the public website.',
          'The page may show older configuration while a request is pending or has failed. Loading and error state remain available separately. Regression tests cover first-load failures, retries and failed saves while checking that the existing palette is retained.',
        ],
      },
      {
        id: 'typed-editing',
        label: 'Draft editing',
        title: 'Edit a draft and publish it only on Save',
        paragraphs: [
          'An editor bound directly to shared content can mutate the public page before Save, making Cancel unreliable. Generic content methods can also accept a payload for the wrong section if their types are too broad.',
          'I kept editor changes in a separate draft and added tests confirming that Cancel leaves the original content unchanged. I typed saveSection with a section key and RestaurantContent[K], so the selected section determines the accepted payload.',
          'The generic method catches mismatched section payloads in TypeScript. Server validation checks incoming HTTP data, while draft isolation lets users cancel an edit without changing the shared page state.',
        ],
      },
      {
        id: 'branding-contrast',
        label: 'Color contrast',
        title: 'Choose readable text for configurable brand colors',
        paragraphs: [
          'A restaurant can choose a light or dark brand color. A fixed foreground can become unreadable when the background changes.',
          'I used a reactive effect to apply accepted colors as CSS custom properties. To choose readable foregrounds, I linearize the RGB values, calculate relative luminance and compare black and white contrast ratios for primary and button fills.',
          'The calculation covers text on primary and button fills. Other surfaces, focus indicators and validation messages still need to be checked as part of the complete theme.',
        ],
      },
      {
        id: 'api-and-persistence',
        label: 'Authorization',
        title: 'Check restaurant access on the server',
        paragraphs: [
          'An authenticated user should not gain access to a different restaurant merely by changing a client-side identifier. A configurable website needs an authorization boundary as well as a theme.',
          'I resolved restaurant configuration from the request host and checked the authenticated user against that restaurant on the server. The authorization function verifies the JWT and user record; the client interceptor adds bearer credentials only to /api/ requests and handles expired sessions.',
          "Host configuration is part of this authorization path, and protected endpoints need to apply the same checks. Client route guards control navigation; the server decides whether the user can access the restaurant's data.",
        ],
      },
      {
        id: 'reservation-state',
        label: 'Reservations',
        title: 'Confirm deletion before changing the reservation list',
        paragraphs: [
          'Removing a reservation from the screen before knowing the result can make the administrator believe an operation succeeded when the API rejected it.',
          'I used httpResource for bookings and messages and derived their loading and error state in ReservationsStore. I remove a reservation from the local list only after the delete request succeeds, avoiding an optimistic change that would need rollback.',
          "The list waits for the server response, avoiding an optimistic update that would need to be reversed on failure. Other administrators' views still need a refresh to reflect the change.",
        ],
      },
    ],
    flow: {
      title: 'Content management across the stack',
      steps: [
        {
          title: 'Administration',
          detail: 'An administrator edits restaurant content through the Angular dashboard.',
        },
        {
          title: 'Resource API',
          detail:
            'The NestJS API delegates requests to server-side resource handling and authorization.',
        },
        {
          title: 'Persistence',
          detail: 'Mongoose models connect the API to MongoDB.',
        },
        {
          title: 'Public website',
          detail:
            'The Angular customer interface presents restaurant information, menus, and events.',
        },
      ],
    },
    references: [
      {
        label: 'Configuration service — reactive state and typed updates',
        url: 'https://github.com/vitNapastiuk98/whitelabelRestaurant/blob/58ca6e18683c3bfac56663663054481a3a15b837/client/src/app/features/whitelabel/data-access/whitelabel.service.ts',
      },
      {
        label: 'Configuration tests — retries, failed saves and contrast',
        url: 'https://github.com/vitNapastiuk98/whitelabelRestaurant/blob/58ca6e18683c3bfac56663663054481a3a15b837/client/src/app/features/whitelabel/data-access/whitelabel.service.spec.ts',
      },
      {
        label: 'Editor tests — canceled drafts preserve original data',
        url: 'https://github.com/vitNapastiuk98/whitelabelRestaurant/blob/58ca6e18683c3bfac56663663054481a3a15b837/client/src/app/features/restaurant/ui/editors/editors-signal-forms.spec.ts',
      },
      {
        label: 'Server authentication — host and user restaurant checks',
        url: 'https://github.com/vitNapastiuk98/whitelabelRestaurant/blob/58ca6e18683c3bfac56663663054481a3a15b837/server/src/lib/auth.ts',
      },
      {
        label: 'Angular — reactive HTTP resources',
        url: 'https://angular.dev/guide/http/http-resource',
      },
      {
        label: 'W3C — understanding minimum contrast',
        url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      },
    ],
  },
  interviewforge: {
    lead: 'A privacy-first interview prep platform running entirely locally with Ollama, sandboxed code execution, and a cover letter system that learns from your successful applications. No cloud, no API keys, no data leaves your machine — all questions, evaluations, and cover letters generated on your hardware.',
    scopeNote:
      'The project demonstrates local AI integration patterns, secure code execution in browser sandboxes, and feedback-driven generation that improves from user outcomes.',
    sections: [
      {
        id: 'local-ai-integration',
        label: 'Local AI',
        title: 'Ollama integration without cloud dependencies',
        paragraphs: [
          'Most AI tools call OpenAI or Anthropic APIs. I wanted something that works offline and keeps data private. Ollama runs LLMs locally: you pull a model like Qwen or Llama, and it runs on your machine. No API keys, no billing, no data leaves your computer.',
          "The integration wasn't straightforward. Ollama's API is simple (POST to /api/generate), but handling streaming responses, managing model selection, and dealing with slow inference on large models required careful state management. I built a model service that abstracts the Ollama client, handles connection health checks, and provides a clean interface for the rest of the app.",
          "The tricky part: prompt engineering for different tasks. Question generation needs different prompts than code review. Cover letter generation needs yet another approach. I built a prompt template system where each task type has its own template with placeholders for context (topic, difficulty, user's answer, etc.). Templates are stored as markdown files so I can iterate on them without touching code.",
        ],
      },
      {
        id: 'sandboxed-execution',
        label: 'Code execution',
        title: 'Running user code safely in the browser',
        paragraphs: [
          'Interview prep means users write code and want to test it. Running arbitrary JavaScript in the browser is dangerous: it can access your cookies, make network requests, or crash the tab. I needed a way to execute code safely and capture the output.',
          "Solution: browser Workers and sandboxed iframes. For simple JavaScript, I create a Web Worker, post the user's code to it, and let it run. Workers can't access the DOM or cookies, so they're isolated. I add a 3-second timeout: if the code takes longer, I terminate the worker and show a timeout error.",
          "For DOM and React code, I need a real browser environment. I create a hidden iframe with a sandboxed document, inject the user's code, and run it. The iframe has no access to the parent window, so it can't escape the sandbox. After execution, I extract the results and clean up the iframe.",
          "The hidden tests are the interesting part. When I generate a coding question, I also generate hidden test cases. These tests run in the same sandbox, but the user doesn't see the test code. This prevents cheating: you can't just hardcode the answer if you don't know what the tests check.",
        ],
      },
      {
        id: 'cover-letter-learning',
        label: 'Learning from success',
        title: 'Cover letters that improve based on your wins',
        paragraphs: [
          'Most cover letter generators are dumb: they take your resume and the job description, call an LLM, and spit out generic text. I wanted something smarter: a system that learns from your successful applications.',
          "Here's how it works: when you apply for a job, you track whether you got an interview. If you did, that cover letter is marked as successful. The system stores the letter, the job description, and the outcome. Next time you apply for a similar role, the generator retrieves your successful letters as examples and uses them as context for the LLM.",
          "The implementation: I built a feedback loop. Each application has a status (applied, interview, rejected). When you mark one as successful, it goes into a 'learned examples' pool. The prompt template for cover letter generation includes a section for 'successful examples from similar roles' where I inject 2-3 past letters that worked. The LLM sees what worked for you and generates something in a similar style.",
          'The privacy angle: all of this data stays in your local SQLite database. No cloud, no tracking. Your successful cover letters are your data, not mine.',
        ],
      },
      {
        id: 'architecture-decisions',
        label: 'Architecture',
        title: 'Why NestJS + React + SQLite',
        paragraphs: [
          "I chose NestJS for the backend because it's TypeScript-first, has good DI, and integrates well with TypeORM. The backend handles: Ollama communication, SQLite queries, PDF parsing, and serving the React frontend. It's a monolith, but it's a clean monolith: clear module boundaries, dependency injection everywhere.",
          "React 19 for the frontend because it's what I know best, and Vite makes the dev experience fast. The frontend is mostly stateless: it calls the backend API, gets results, renders them. State management is simple: React Query for server state, local state for UI.",
          "SQLite via better-sqlite3 because it's fast, reliable, and requires no setup. The database stores: topics, questions, user answers, application tracking, cover letters, and extracted CV text. All in one file (~/.interviewforge/db.sqlite). Backup is just copying the file.",
          'The monorepo structure: pnpm workspaces with backend/, frontend/, and shared/ packages. Shared contains TypeScript interfaces and validation schemas (using Zod) that both frontend and backend use. This prevents type mismatches between API requests and responses.',
        ],
      },
    ],
    flow: {
      title: 'Local AI interview prep flow',
      steps: [
        {
          title: 'Topic selection',
          detail: 'User selects topic and difficulty level from the frontend',
        },
        {
          title: 'Question generation',
          detail: 'Backend uses Ollama with prompt template to generate contextual question',
        },
        {
          title: 'Answer evaluation',
          detail: 'User submits answer, backend evaluates with rubric-based feedback',
        },
        {
          title: 'Mastery tracking',
          detail: 'Spaced repetition algorithm updates review interval based on performance',
        },
      ],
    },
    references: [
      {
        label: 'Ollama - Local LLM runner',
        url: 'https://ollama.com/',
      },
      {
        label: 'Web Workers API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
      },
      {
        label: 'better-sqlite3 - Fast SQLite for Node.js',
        url: 'https://github.com/WiseLibs/better-sqlite3',
      },
      {
        label: 'Zod - TypeScript-first schema validation',
        url: 'https://zod.dev/',
      },
    ],
  },
};
