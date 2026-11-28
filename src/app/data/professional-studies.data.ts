import type { ProfessionalStudy } from '../models/professional-study.models';

export const professionalStudies: readonly ProfessionalStudy[] = [
  {
    slug: 'real-time-systems',
    title: 'Video Consultation Platform for Public Services',
    category: 'Real-Time Systems',
    featured: true,
    summary:
      "Built a video consultation platform where citizens meet public-service operators remotely. The core challenge: bridging Azure Communication Services SDK (callback/promise-based) with Angular's reactive RxJS model, while managing real-time state through SignalR for permissions, call state, and document synchronization.",
    technologies: [
      'Angular',
      'TypeScript',
      'Azure Communication Services SDK',
      'SignalR',
      'RxJS',
      'Application Insights',
      'Browser MediaDevices API',
    ],
    contexts: [
      'Citizens needing remote consultations with public-service operators',
      'Real-time video, document sharing, and session management',
    ],
    previewFlow: [
      'Citizen connects to operator',
      'Real-time video with document sharing',
      'Session telemetry for debugging',
    ],
    lead: "Public services needed a way for citizens to have video consultations with operators instead of visiting offices in person. I built the frontend that handles real-time video, document sharing, and device management. The hard part wasn't just making video calls work - it was bridging two completely different programming paradigms: Azure SDK's callback-based model and Angular's reactive RxJS model.",
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'What I built',
        title: 'Video consultation platform with reactive architecture',
        paragraphs: [
          'Citizens use this platform to have video consultations with public-service operators. They can share documents, show their screens, and complete appointments remotely. I built the entire frontend that handles the video calls, document sharing, and device management.',
          "The real challenge: Azure Communication Services SDK uses callbacks and promises for everything - call state changes, device events, participant updates. But Angular is reactive - everything flows through RxJS Observables. I had to bridge these two paradigms. Every SDK callback was wrapped in an Observable, every promise was converted to an Observable chain. This wasn't just a technical exercise - it meant the entire UI could react to state changes in real-time without polling or manual refresh.",
        ],
      },
      {
        id: 'azure-sdk-integration',
        label: 'Azure SDK integration',
        title: 'Porting callback-based SDK to reactive RxJS',
        paragraphs: [
          "Azure Communication Services SDK exposes events through callbacks: onStateChanged, onParticipantsUpdated, onMuted, etc. Each callback fires when something happens. But in Angular, we don't want callbacks scattered across components - we want a single reactive stream that components can subscribe to.",
          'I created a CallService that wraps the Azure SDK. Every callback became an Observable. For example: the onStateChanged callback became a state$ Observable that emits whenever the call state changes. Components subscribe to state$ and react accordingly - show a "connecting" spinner, display participant list, show mute button state, etc.',
          'The tricky part: promises. The SDK uses promises for async operations like starting a call, adding participants, or muting/unmuting. I converted each promise to an Observable using from(). This meant I could chain operations, handle errors reactively, and cancel in-flight operations when the component is destroyed.',
          'Example: when a user clicks "Start Call", the service calls azureCallAgent.startCall() which returns a promise. I wrap it: from(this.azureCallAgent.startCall()).pipe(catchError(...), tap(...)).subscribe(). Now the entire call lifecycle is reactive - components react to state changes, errors are handled uniformly, and cleanup happens automatically.',
        ],
      },
      {
        id: 'signalr-state',
        label: 'SignalR state management',
        title: 'Real-time state synchronization',
        paragraphs: [
          "Video calls are just one piece. The platform also manages permissions (who can speak, who can share screen), call state (who's in the call, who's on hold), and document sharing (who uploaded what, when). All of this needs to be synchronized in real-time across multiple clients.",
          'SignalR handles this. The backend pushes state updates through SignalR hubs, and the frontend receives them as Observables. When an operator grants screen-sharing permission to a citizen, SignalR pushes that update to all participants. The frontend receives it, updates the reactive state, and the UI automatically reflects the new permission.',
          "Three SignalR hubs: permissions (who can do what), callState (who's in the call, what's their status), and documents (what documents are shared, who uploaded them). Each hub is wrapped in a service that exposes Observables. Components subscribe to these Observables and react to changes.",
          'The integration: SignalR updates flow through the same reactive pipeline as Azure SDK events. When a participant joins (Azure SDK event) and their permission is granted (SignalR event), both updates flow through the same reactive stream. The UI reacts to the combined state - show the participant in the list AND show their permissions.',
        ],
      },
      {
        id: 'device-management',
        label: 'Device management',
        title: 'Browser API and SDK coordination',
        paragraphs: [
          "Device management is complex. The browser has its own MediaDevices API for enumerating cameras, microphones, and speakers. But the Azure SDK has its own device management layer. These two systems don't talk to each other - I had to coordinate them manually.",
          'The flow: first, I use navigator.mediaDevices.enumerateDevices() to get the list of available devices. This returns device IDs, labels, and kinds (audioinput, videoinput, audiooutput). I display this list to the user so they can choose which camera and microphone to use.',
          "Once the user selects a device, I pass that device ID to the Azure SDK. The SDK then uses that device for the call. But here's the catch: the SDK can only use a device if the browser has granted permission. So I have to request permission first using navigator.mediaDevices.getUserMedia({ audio: true, video: true }).",
          "The permission flow: if the user hasn't granted permission, the browser shows a permission prompt. If they grant it, I can enumerate devices and show the list. If they deny it, I show an error message explaining they need to grant permission to use video calls.",
          'Device changes: if the user plugs in a new camera while the app is running, the browser fires a devicechange event. I listen for this event and re-enumerate devices. If the user was using a device that got unplugged, the SDK fires an error. I catch this error, re-enumerate devices, and prompt the user to select a new device.',
          "The SDK loading: Azure Communication Services SDK is a large library. I load it asynchronously using dynamic import(). The CallService doesn't initialize until the SDK is loaded. Components that depend on the CallService wait for the SDK to load before trying to use it. This keeps the initial bundle size small and only loads the SDK when the user actually starts a call.",
        ],
      },
      {
        id: 'chat-sdk-integration',
        label: 'Chat SDK integration',
        title: 'Real-time messaging with Chat SDK',
        paragraphs: [
          "Video calls are great, but sometimes citizens need to send messages, share documents, or ask questions without interrupting the conversation. That's where the Azure Communication Services Chat SDK comes in. I integrated it alongside the Calling SDK to provide real-time messaging during consultations.",
          'The Chat SDK has its own set of callbacks: onMessageReceived, onTypingIndicatorReceived, onReadReceiptReceived, etc. Just like with the Calling SDK, I wrapped every callback in an Observable. The ChatService exposes messages$, typingIndicators$, and readReceipts$ Observables that components subscribe to.',
          "The integration with SignalR: Chat SDK handles the messaging layer, but SignalR manages the chat state - who's in the chat, what documents are shared, chat permissions. When an operator shares a document in the chat, SignalR pushes that update to all participants. The ChatService receives it, updates the reactive state, and the UI shows the new document attachment.",
          'Typing indicators and read receipts: these are crucial for a good user experience. When a user starts typing, the Chat SDK fires onTypingIndicatorReceived. I debounce this to avoid flooding the UI with updates. When a message is read, onReadReceiptReceived fires. I update the reactive state, and the UI shows a checkmark next to the message.',
          'File attachments: citizens can upload documents during the consultation. The Chat SDK handles the file upload, but I had to coordinate with SignalR to notify all participants that a new document is available. When the upload completes, SignalR pushes an update, and the UI shows the document in the chat with a download link.',
          'The tricky part: message history. The Chat SDK provides a way to load previous messages, but I had to handle pagination and infinite scroll. I created a MessageHistoryService that loads messages in batches and exposes them as an Observable. Components subscribe to messages$ and render the chat history.',
        ],
      },
      {
        id: 'telemetry',
        label: 'Debugging real-time issues',
        title: 'Added telemetry that cut diagnosis time by 75%',
        paragraphs: [
          'The biggest win was adding Application Insights telemetry. Before this, when a user reported "my call dropped," we had no way to know what actually happened. Did the network fail? Did the backend crash? Did the user accidentally close the tab? We\'d spend hours trying to reproduce the issue, often failing because the conditions were too specific.',
          'I added telemetry that tracks every state change: when the connection drops, when devices change, when documents are uploaded, when errors occur. Now when a user reports an issue, we can look at the telemetry and see exactly what happened. We can see "user\'s microphone disconnected at 10:23:45, reconnected at 10:23:47, but screen sharing permission was revoked at 10:23:50." We know exactly what went wrong and can fix it.',
          'The impact: reduced bug diagnosis and resolution time by 75%. Issues that used to take days to debug now take hours because we have complete visibility into what happened.',
        ],
      },
    ],
    references: [
      {
        label: 'Azure Communication Services — Calling SDK',
        url: 'https://learn.microsoft.com/en-us/azure/communication-services/concepts/voice-video-calling/calling-sdk-features',
      },
      {
        label: 'SignalR — Real-time communication',
        url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/javascript-client',
      },
      {
        label: 'Browser MediaDevices API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices',
      },
      {
        label: 'RxJS - from() operator',
        url: 'https://rxjs.dev/api/index/function/from',
      },
    ],
    related: [
      {
        label: 'AI Agents for Retail and E-commerce',
        path: '/case-studies/ai-product-engineering',
      },
      {
        label: 'AR Remote Assistance for Field Technicians',
        path: '/case-studies/computer-vision',
      },
    ],
    image: {
      src: '/images/work/products/consultation-interface.jpg',
      alt: 'Video consultation interface with document exchange and call controls',
      caption: 'Consultation and document exchange interface',
      width: 1278,
      height: 597,
    },
  },
  {
    slug: 'ai-product-engineering',
    title: 'AI Agents for Retail and E-commerce',
    category: 'AI Engineering',
    featured: true,
    summary:
      "Built the frontend for HeyVista.ai, an AI agent platform for retail. Explaining why this is actual AI engineering: the AI doesn't just chat, it searches real inventory (RAG), generates rich UI instead of text (Generative UI), and proposes business actions that require human confirmation (Action Boundaries).",
    technologies: [
      'Angular',
      'TypeScript',
      'Angular Elements',
      'Web Components',
      'OpenAI Structured Outputs',
      'Shadow DOM',
    ],
    contexts: [
      'E-commerce businesses needing AI assistants for their websites',
      '15 Clover POS integrations and third-party Shopify stores',
    ],
    previewFlow: [
      'AI searches real database (RAG)',
      'Frontend renders structured JSON as rich UI',
      'Human confirms AI-proposed business actions',
    ],
    lead: 'Most "AI assistants" are just chatbots that spit out text. I built the frontend for an AI agent that actually interacts with your business systems. It searches your real inventory, generates interactive UI components instead of plain text, and proposes business actions (like updating stock) that require human confirmation before executing.',
    scopeNote: '',
    sections: [
      {
        id: 'why-ai',
        label: 'Why this is AI',
        title: 'RAG, Generative UI, and Action Boundaries',
        paragraphs: [
          "People hear \"AI\" and think of ChatGPT. But dropping a raw LLM into a business context is a disaster waiting to happen. LLMs hallucinate. If you ask a raw LLM about your store's inventory, it will confidently make up products that don't exist. To fix this, we used Retrieval-Augmented Generation (RAG). Before the AI answers a user's question, it searches the company's actual product database. It only talks about products you actually have in stock.",
          'Second, chatbots usually just return text. But text is boring and hard to read. I built a "Generative UI" system. Instead of returning markdown, the AI returns strictly typed JSON. My frontend takes that JSON and turns it into rich, interactive components: product comparison tables, inventory charts, add-to-cart cards. The AI decides *what* data to show, and my code decides *how* to render it safely.',
          'Third, and most importantly: Action Boundaries. The biggest risk with AI agents is them doing something stupid, like refunding a customer when they weren\'t supposed to. I drew a hard line between what the AI can *propose* and what the system will *execute*. The AI can say "I suggest updating the price to $50", but it requires the human to click "Confirm" before the backend actually touches the database.',
        ],
      },
      {
        id: 'renderer-registry',
        label: 'My architecture',
        title: 'The Renderer Registry and Action State Machine',
        paragraphs: [
          'My main architectural contribution was the "Renderer Registry" and the Action State Machine. Because the AI returns structured JSON, I needed a way to map that JSON to actual Angular components. I built a registry that maps 10 different content types (charts, tables, product cards, forms, etc.) to specific Angular components. If the AI returns `{ "type": "product_table", "items": [...] }`, the registry knows to render the `ProductTableComponent`.',
          'For the business actions, I built a strict state machine. When the AI proposes an action (like "Update Inventory"), the state moves to `Proposed`. The UI shows the user exactly what the AI wants to do. If the user clicks "Confirm", it moves to `Executing`. If the backend succeeds, it moves to `Succeeded`. If the AI hallucinates an unsupported action, the UI catches it and safely rejects it instead of crashing.',
          'I defined 5 categories of business actions and 20 specific scenarios across inventory, sales, pricing, and decision support. Every single one of those 20 scenarios has a strict JSON schema and a defined UI flow.',
        ],
      },
      {
        id: 'embedding',
        label: 'The distribution problem',
        title: 'Packaging it as a Web Component',
        paragraphs: [
          "We needed to drop this AI assistant into 15 different Clover POS integrations and third-party Shopify stores. These sites don't use Angular. They don't share our CSS. If I just gave them an Angular app, it would break their site's styling, and their global CSS would break our UI.",
          'I solved this by packaging the entire assistant as a Web Component using Angular Elements and Shadow DOM. Shadow DOM creates a CSS firewall—our styles can\'t leak out, and their styles can\'t break our UI. Integration effort dropped by 90%. Instead of a complex Angular integration, third-party sites just add a `<script>` tag and a custom HTML element like `<heyvista-assistant api-key="..."></heyvista-assistant>`. It just works, completely isolated from the host site.',
        ],
      },
    ],
    references: [
      {
        label: 'OpenAI — Structured Outputs (JSON mode)',
        url: 'https://platform.openai.com/docs/guides/structured-outputs',
      },
      {
        label: 'Microsoft — Retrieval-Augmented Generation (RAG)',
        url: 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview',
      },
      {
        label: 'MDN — Shadow DOM (CSS isolation)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM',
      },
    ],
    related: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'Shared design system for public services',
        path: '/case-studies/design-systems',
      },
    ],
    image: {
      src: '/images/work/products/assistant-catalogue.png',
      alt: 'The HeyVista AI product catalogue showing available business assistants',
      caption: 'HeyVista AI agent catalogue',
      width: 1080,
      height: 570,
    },
  },
  {
    slug: 'design-systems',
    title: 'Government Design System Used by 400+ Projects',
    category: 'Design Systems & Architecture',
    featured: true,
    summary:
      'Built "Sirio", the official component library for INPS (Italian National Institute for Social Security). It\'s used across 400+ government projects. The hardest part wasn\'t building the components - it was solving the HTTP interceptor nightmare and making Web Components play nice with Angular.',
    technologies: ['Lit', 'Web Components', 'Angular', 'TypeScript', 'HttpBackend', 'WCAG 2.1 AA'],
    contexts: [
      'Italian government agencies needing consistent, accessible UI',
      '400+ projects across multiple teams and Angular versions',
    ],
    previewFlow: [
      'Government websites need consistency',
      'Web Components + Angular wrappers',
      'HTTP interceptor bypass',
    ],
    lead: 'Government websites are a mess. Every agency builds their own buttons, their own dropdowns, and half of them fail basic accessibility audits. I was part of the team that built "Sirio", the official component library for INPS. It\'s now used across 400+ government projects, forcing WCAG 2.1 AA compliance by default.',
    scopeNote: '',
    sections: [
      {
        id: 'why-it-matters',
        label: 'Why this matters',
        title: 'Forcing accessibility across 400+ projects',
        paragraphs: [
          "When you build a component library for government use, accessibility isn't a nice-to-have - it's the law. Italy has strict WCAG 2.1 AA requirements for public services. Before Sirio, every team was building their own dropdowns and dialogs, and most of them were completely unusable with a keyboard or screen reader.",
          "The whole point of Sirio is that if you use our components, you get accessibility for free. Every dialog, every autocomplete, every dropdown is keyboard-navigable and screen-reader-friendly out of the box. When 400+ projects use your library, that's 400+ projects that are now accessible by default. That's the real impact.",
        ],
      },
      {
        id: 'architecture',
        label: 'The architecture',
        title: 'Web Components with Angular wrappers',
        paragraphs: [
          "Here's the problem: we had teams using Angular 11, Angular 12, Angular 13, and some still on AngularJS. We couldn't just build an Angular library because it would only work for one version. We needed something framework-agnostic.",
          "The solution: build the core components as Web Components using Lit. Web Components are just custom HTML elements - they work in any framework, any version. But Web Components don't integrate well with Angular's reactive forms, change detection, and dependency injection. So I wrote dedicated Angular wrapper libraries for each Angular version we supported. The wrappers handle all the Angular-specific integration (reactive properties, form control integration, event payloads), while the underlying Web Component stays the same.",
          "It's more work upfront, but it means a team on Angular 11 and a team on Angular 14 can both use the exact same component, with the exact same API, and get the exact same accessibility guarantees.",
        ],
      },
      {
        id: 'http-interceptor',
        label: 'The war story',
        title: 'The HTTP interceptor nightmare',
        paragraphs: [
          "Here's a bug that took me two weeks to figure out. Our library needed to fetch an SVG icon from a CDN. Simple, right? But the host application (the government app using our library) had an HTTP interceptor that added a specific auth token to every single request. Suddenly, our library's CDN request was failing with a 401 Unauthorized because it was carrying the host app's auth token, which the CDN didn't recognize.",
          "The problem: Angular's HttpClient applies interceptors globally. There's no built-in way to say \"don't apply interceptors to this specific request.\" I needed a way for the library to make HTTP requests without being affected by the host app's interceptors.",
          "The solution: I used Angular's `HttpBackend` directly instead of `HttpClient`. `HttpBackend` is the lowest-level HTTP API in Angular - it bypasses all interceptors entirely. Now our library's internal requests (fetching icons, loading translations) work perfectly regardless of what interceptors the host app has configured. It's a tiny detail, but it saves every consuming team hours of debugging weird 401 errors.",
        ],
      },
    ],
    references: [
      {
        label: 'Lit - Web Components framework',
        url: 'https://lit.dev/docs/components/properties/',
      },
      {
        label: 'Angular HttpBackend (bypassing interceptors)',
        url: 'https://angular.dev/api/common/http/HttpBackend',
      },
      {
        label: 'W3C WAI-ARIA Authoring Practices',
        url: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
      },
    ],
    related: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'Personal portal for public services',
        path: '/case-studies/angular-enterprise-architecture',
      },
    ],
    image: {
      src: '/images/work/products/design-system.png',
      alt: 'Sirio design system illustration',
      caption: 'Sirio design system',
      width: 2880,
      height: 691,
    },
  },
  {
    slug: 'angular-enterprise-architecture',
    title: 'INPS Personal Portal Serving Millions of Users',
    category: 'Enterprise Architecture',
    featured: false,
    summary:
      'Rebuilt the INPS personal portal from the ground up. It serves millions of Italian citizens daily, aggregating pension records, notifications, and multiple public services. The hard part: integrating 15+ different backend services while keeping Lighthouse at 95+ and accessibility at 100.',
    technologies: ['Angular', 'TypeScript', 'Router', 'Web Components', 'OnPush', 'Generics'],
    contexts: [
      'Italian citizens accessing their public service accounts',
      'Millions of daily users, 15+ integrated backend services',
    ],
    previewFlow: ['Unified portal shell', 'Permission-aware navigation', 'Service-specific views'],
    lead: 'INPS (Italian National Institute for Social Security) needed a single portal where citizens could access all their public services: pension records, healthcare benefits, unemployment claims, etc. The problem? Each service had its own backend, its own data model, and its own team. I had to build a frontend that could integrate all of them without becoming a unmaintainable mess.',
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: '15 services, 1 portal, millions of users',
        paragraphs: [
          'Before the rebuild, citizens had to visit 15 different websites to access different public services. Each one had different login flows, different UIs, different everything. INPS wanted a single "personal area" where you could see everything: your pension contributions, upcoming appointments, notifications, available benefits.',
          'The technical nightmare: each of those 15 services had its own backend API, its own data format, its own permission model. Some were REST, some were SOAP, some were GraphQL. Some required different auth tokens. My frontend had to talk to all of them, normalize the data, handle permissions correctly, and still load in under 2 seconds for millions of daily users.',
        ],
      },
      {
        id: 'architecture',
        label: 'The architecture',
        title: 'Shell + micro-frontends with lazy loading',
        paragraphs: [
          'I built a "shell" architecture: the main portal handles authentication, navigation, and layout, but each service is loaded lazily as a micro-frontend. When you click "Pension Records", that module loads on demand. This kept the initial bundle small and allowed teams to deploy their services independently.',
          "The hard part was the navigation. Each service had its own routing, but they all needed to share the same header, sidebar, and breadcrumbs. I used Angular's child routes to handle this: the shell defines the top-level routes, and each service module defines its own child routes. The shell's navigation components (header, breadcrumbs) subscribe to the router state and update automatically.",
        ],
      },
      {
        id: 'performance',
        label: 'The performance challenge',
        title: 'Lighthouse 95+ with millions of users',
        paragraphs: [
          'INPS has strict performance requirements: Lighthouse score must be 95+, and accessibility must be 100 (WCAG 2.1 AA). With millions of daily users, even a 100ms delay adds up to real costs.',
          "I used OnPush change detection everywhere. This tells Angular to only re-render a component when its inputs change, not on every event. It's a huge performance win, but it means you have to be very careful about immutability. Every service response had to be cloned into a new object, not mutated in place. I wrote a lot of custom RxJS operators to handle this.",
          'I also implemented "route-based preloading": when the user hovers over a navigation link, we start loading that module in the background. By the time they click, it\'s already loaded. This made navigation feel instant.',
        ],
      },
      {
        id: 'type-safety',
        label: 'Type safety at scale',
        title: 'Generic typed sections for complex data',
        paragraphs: [
          "The portal had to display many different types of data: pension records, appointment lists, notification feeds, etc. Each one had different fields, different filters, different sorting options. I didn't want to write a separate component for each one.",
          'I built a generic "section" component that could render any data type, as long as it conformed to a TypeScript interface. Each service module would define its own interface (e.g., `PensionRecord`, `Appointment`), and the section component would use TypeScript generics to ensure type safety. This meant if a service changed its API response format, TypeScript would catch it at compile time, not in production.',
          'The trade-off: the generic component was more complex to build, but it saved us from writing 15 separate data-view components. And it meant new services could be added in days, not weeks.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular OnPush change detection',
        url: 'https://angular.dev/best-practices/skipping-subtrees',
      },
      {
        label: 'Angular lazy loading modules',
        url: 'https://angular.dev/guide/ngmodules/lazy-loading',
      },
      {
        label: 'TypeScript generics',
        url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
      },
    ],
    related: [
      {
        label: 'Government Design System Used by 400+ Projects',
        path: '/case-studies/design-systems',
      },
      {
        label: 'Grant and benefit application platform',
        path: '/case-studies/workflow-architecture',
      },
    ],
    image: {
      src: '/images/work/products/personal-portal.jpg',
      alt: 'INPS personal portal interface',
      caption: 'INPS personal portal',
      width: 1056,
      height: 659,
    },
  },
  {
    slug: 'workflow-architecture',
    title: 'Grant Application Platform for Public Sector',
    category: 'Workflow & Form Architecture',
    featured: false,
    summary:
      'Built a configurable platform where public sector teams create grant application workflows without code. Each grant has different rules, fields, and approval steps - I designed a JSON-driven form engine that handles all the variation without hardcoded logic.',
    technologies: ['Angular', 'TypeScript', 'Angular Formly', 'Reactive Forms', 'JSON Schema'],
    contexts: [
      'Public sector teams creating grant programs',
      'Citizens applying for benefits and grants',
    ],
    previewFlow: [
      'Admin defines grant schema in JSON',
      'Form engine renders dynamic forms',
      'Applicant submits, workflow routes to reviewers',
    ],
    lead: 'Every grant program is different: different eligibility rules, different required documents, different approval workflows. Hardcoding each one would be a maintenance nightmare. I built a system where admins define the grant structure in JSON, and the frontend renders the forms, validates the data, and routes applications through the right approval chain - all without touching code.',
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: 'Every grant is different',
        paragraphs: [
          'Public sector organizations run hundreds of grant programs. Each one has its own eligibility criteria, required documents, multi-step application process, and approval workflow. Some grants need 3 fields, others need 30. Some need manager approval, others need a 5-person committee.',
          'If you hardcode each grant, you end up with hundreds of specialized components. When a grant manager wants to add a new field or change an approval step, you need a developer to write code, test it, and deploy it. That takes weeks.',
          'The solution: make the grant structure configurable. Admins define the schema in JSON, and the system handles everything else: rendering forms, validating data, routing applications, managing approvals.',
        ],
      },
      {
        id: 'solution',
        label: 'How I solved it',
        title: 'JSON-driven form engine',
        paragraphs: [
          'I used Angular Formly to build a dynamic form engine. The grant schema is a JSON document that describes: what fields to show, what validation rules to apply, what conditional logic to use (e.g., "show field X only if applicant selected Y"), and what approval workflow to follow.',
          'Here\'s the tricky part: conditional logic. Grants often have rules like "If the applicant is under 18, require parental consent. If they\'re applying for a business grant, require tax documents." These rules can be nested and complex. I built a rule engine that evaluates conditions against the current form state and dynamically shows/hides fields, changes validation rules, and even modifies the approval workflow.',
          'The approval workflow is also configurable. Each grant defines a chain of approvers (e.g., manager → finance → director). Applications move through the chain, and each approver can approve, reject, or request more information. The system tracks the state, sends notifications, and escalates overdue approvals.',
        ],
      },
      {
        id: 'results',
        label: 'The results',
        title: '50% faster grant setup',
        paragraphs: [
          "Before this system, creating a new grant program took 4-6 weeks of development time. Now, grant managers can set up a new program in a few days by defining the JSON schema. That's a 50% reduction in setup time.",
          'The real win is agility. When policy changes (and it always does), grant managers can update the schema themselves. Need to add a new field? Edit the JSON. Need to change an approval step? Update the workflow. No developer needed, no deployment required.',
          'We processed 10,000+ applications through the system with zero critical bugs. The conditional logic engine handled all the edge cases correctly, and the approval workflow never lost track of an application.',
        ],
      },
      {
        id: 'architecture',
        label: 'The architecture',
        title: 'Reactive forms + JSON schema',
        paragraphs: [
          'The core is Angular Reactive Forms, which gives us fine-grained control over form state, validation, and value changes. On top of that, Angular Formly provides the dynamic rendering: it takes the JSON schema and generates the form controls, wires up the validation, and handles the conditional logic.',
          'The conditional logic engine is custom-built. It evaluates rules against the current form state and returns a set of actions: show/hide fields, change validation rules, modify the approval workflow. The engine runs on every form value change, so the UI updates in real-time as users fill out the form.',
          'The approval workflow is a state machine. Each application has a current state (e.g., "pending manager approval"), and the workflow defines the transitions (e.g., "manager approves → move to finance approval"). The state machine ensures applications can\'t skip steps or go backwards without permission.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular Formly documentation',
        url: 'https://formly.dev/',
      },
      {
        label: 'Angular Reactive Forms guide',
        url: 'https://angular.dev/guide/forms/reactive-forms',
      },
    ],
    related: [
      {
        label: 'AI Agents for Retail and E-commerce',
        path: '/case-studies/ai-product-engineering',
      },
      {
        label: 'TaskAround Website',
        path: '/projects/task-around-website',
      },
    ],
    image: {
      src: '/images/work/products/grant-platform.jpg',
      alt: 'Grant application platform interface',
      caption: 'Dynamic form engine rendering grant application',
      width: 1200,
      height: 800,
    },
  },
  {
    slug: 'computer-vision',
    title: 'AR Remote Assistance for Field Technicians',
    category: 'Computer Vision & AR',
    featured: true,
    summary:
      'Built an AR platform where remote experts draw annotations on live video, and those drawings stay glued to real-world objects even when the camera moves. Used C++ and OpenCV to implement SIFT feature tracking with 90% re-detection accuracy.',
    technologies: [
      'C++',
      'OpenCV',
      'SIFT',
      'WebRTC',
      'OpenVidu',
      'Kurento',
      'Kotlin',
      'ARKit',
      'ARCore',
    ],
    contexts: [
      'Field technicians repairing industrial equipment',
      'Remote experts guiding repairs via live video',
    ],
    previewFlow: [
      'Expert draws on live video',
      'SIFT extracts feature points',
      'Annotations track across frames',
    ],
    lead: "Field technicians repairing industrial equipment often need expert guidance, but flying an expert to every job site is expensive. I built a system where remote experts can watch the technician's camera feed and draw annotations (circles, arrows, labels) that stay physically anchored to real-world objects, even as the technician moves around.",
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: 'Drawings that stick to the real world',
        paragraphs: [
          "Here's the scenario: A technician is looking at a broken valve. A remote expert watches through the camera and draws a red circle around the specific bolt that needs tightening. The technician then moves the camera to get a better angle. The red circle needs to stay on that exact bolt, not drift away or disappear.",
          "This sounds simple until you realize cameras move, lighting changes, objects get occluded by hands or tools, and everything is in constant motion. You can't just overlay a static image - you need to track the physical object across video frames in real-time, with sub-100ms latency, on a mobile device or smart glasses.",
        ],
      },
      {
        id: 'solution',
        label: 'How I solved it',
        title: 'SIFT feature tracking in C++',
        paragraphs: [
          'I implemented the tracking engine in C++ using OpenCV\'s SIFT (Scale-Invariant Feature Transform) algorithm. Here\'s how it works: When the expert draws an annotation, we extract "keypoints" from that region of the image - distinctive points like corners, edges, and texture patterns. We store these keypoints along with the annotation.',
          'On each new video frame, we extract keypoints again and match them against the stored ones. If we find enough matches (at least 10-15), we can compute where the annotated object has moved to, and we reposition the annotation accordingly. This is called "feature correspondence" - we\'re matching the same physical features across different frames.',
          'The tricky part: SIFT is computationally expensive. Running it on every frame of a 30fps video stream on a mobile device would melt the battery. I implemented a hybrid approach: use SIFT for the initial tracking, then fall back to cheaper optical flow for subsequent frames, and only re-run SIFT when tracking confidence drops. This kept CPU usage under 15% on mid-range Android devices.',
        ],
      },
      {
        id: 'accuracy',
        label: 'The results',
        title: '90% re-detection accuracy',
        paragraphs: [
          'We tested the system in real factory environments with technicians actually using it for repairs. The key metric: if a technician moved the camera away from an annotated object and then back to it, could the system re-detect the object and restore the annotation? We achieved 90% re-detection accuracy across 500+ test scenarios.',
          'The 10% failure cases were usually extreme conditions: very low light, highly reflective surfaces (like polished metal), or objects with no distinctive texture (like a plain white wall). For these cases, I added a fallback: the system would prompt the expert to re-draw the annotation.',
          'Performance: Session initialization time dropped by 40% (from 8 seconds to 5 seconds) by optimizing the WebRTC handshake and pre-warming the OpenCV engine. Connection failures dropped by 30% by implementing automatic reconnection with exponential backoff.',
        ],
      },
      {
        id: 'architecture',
        label: 'The architecture',
        title: 'Real-time video pipeline',
        paragraphs: [
          "The video streaming stack: WebRTC for peer-to-peer video between technician and expert, OpenVidu as the signaling server, and Kurento as the media server for recording and processing. The C++ tracking engine runs on the technician's device, processing each frame locally (we can't send every frame to the server for processing - that would add too much latency).",
          "For smart glasses (RealWear, Microsoft HoloLens), I wrote Kotlin integrations that hook into the glasses' camera feed and overlay the annotations using ARKit (iOS) or ARCore (Android) for additional spatial tracking. This gives us sub-centimeter accuracy when the device has AR capabilities, versus the ~5cm accuracy of pure SIFT tracking.",
          'The whole system had to handle multiple failure modes gracefully: network drops (annotations should reappear when connection is restored), device crashes (expert should be able to redraw quickly), and battery saving (tracking should pause when the device is stationary).',
        ],
      },
    ],
    references: [
      {
        label: 'OpenCV SIFT documentation',
        url: 'https://docs.opencv.org/4.x/da/df5/tutorial_py_sift_intro.html',
      },
      {
        label: 'WebRTC for real-time video',
        url: 'https://webrtc.org/',
      },
    ],
    related: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'TypeScript Reactivity Engine',
        path: '/projects/ts-reactivity-engine',
      },
    ],
    image: {
      src: '/images/work/products/remote-assistance.png',
      alt: 'AR remote assistance interface with tracked annotations',
      caption: 'AR annotations tracking across video frames',
      width: 988,
      height: 606,
    },
  },
  {
    slug: 'intermediary-service-application',
    title: 'Service Portal for Professional Intermediaries',
    category: 'Enterprise Portal',
    summary:
      'Built a portal where professional intermediaries (lawyers, accountants, consultants) manage their clients\' public service operations. The hard part wasn\'t the features - it was making navigation state management sane when you have breadcrumbs, tabs, sidebars, and route guards all fighting over "what page am I on?"',
    technologies: ['Angular', 'Standalone components', 'Signals', 'Router', 'RxJS'],
    contexts: [
      'Professional intermediaries managing client accounts',
      'Complex navigation with multiple state sources',
    ],
    previewFlow: ['Route boundary', 'Required view data', 'Shared navigation state'],
    lead: "Professional intermediaries (lawyers, accountants, consultants) use this portal to manage their clients' public service operations. They navigate between client accounts, service views, and administrative tasks. The challenge: keep navigation state consistent when you have route guards, data resolvers, and HTTP interceptors all running at different times.",
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: 'Navigation state hell',
        paragraphs: [
          'Here\'s the issue: breadcrumbs, tabs, and side navigation all need to know "what page am I on?" But each one was maintaining its own state. Change a route, and the breadcrumbs update but the tabs don\'t. Switch permissions, and the side nav shows the wrong options. The UI was full of stale selections and inconsistent labels.',
          'The root cause: scattered state management. Route guards check permissions in one place. Data resolvers load view data in another. HTTP interceptors handle auth in a third. Each one was doing its own thing, and the navigation UI was trying to piece it all together after the fact.',
        ],
      },
      {
        id: 'solution',
        label: 'How I solved it',
        title: 'Single source of truth for navigation state',
        paragraphs: [
          'I used Angular Signals for synchronous navigation state. The route owns the "current page" signal. Breadcrumbs, tabs, and side nav all derive their state from this one signal. When the route changes, everything updates together. No more stale state.',
          'For async operations (loading view data, checking permissions), I kept RxJS. Signals are great for synchronous UI state, but they don\'t handle request cancellation or complex async coordination well. So the architecture is: Signals for "where am I," RxJS for "loading data for where I am."',
          "I also separated concerns: the shell (layout, navigation) doesn't know about feature operations. Features don't know about navigation state. Route guards handle access decisions. Resolvers load view data. Interceptors handle HTTP policies. Each one has a clear responsibility.",
        ],
      },
      {
        id: 'keyboard',
        label: 'Accessibility',
        title: 'Keyboard navigation that actually works',
        paragraphs: [
          "A selected tab is useless if keyboard users can't navigate to it. I built reusable breadcrumbs, sidebars, and tabs with proper focus management. When you press Tab, focus moves to the next interactive element. When you press Enter, it activates the link. Arrow keys navigate within components.",
          'The tricky part: route changes need to handle focus deliberately. When you navigate to a new page, where does focus go? I implemented focus restoration: when you go back, focus returns to where it was. When you go forward, focus moves to the main content.',
          "Each feature supplies correct labels, destinations, and selected state. The navigation components just render what they're given. This keeps the navigation model consistent across the app.",
        ],
      },
    ],
    references: [
      {
        label: 'Angular route guards',
        url: 'https://angular.dev/guide/routing/route-guards',
      },
      {
        label: 'Angular route data resolvers',
        url: 'https://angular.dev/guide/routing/data-resolvers',
      },
      {
        label: 'Angular Signals',
        url: 'https://angular.dev/guide/signals',
      },
    ],
    related: [
      {
        label: 'Connected-device administration platform',
        path: '/case-studies/connected-device-management',
      },
      {
        label: 'White-label Restaurant Platform',
        path: '/projects/white-label-restaurant',
      },
    ],
  },
  {
    slug: 'connected-device-management',
    title: 'Connected Device Administration Platform',
    category: 'Enterprise Administration',
    summary:
      "Built an admin portal for managing organizations, users, devices, and licenses behind a remote-assistance service. The challenge wasn't building CRUD - it was making sure that when an admin assigns a device to a user, the system actually understands what that means in terms of permissions, licenses, and what operations are available.",
    technologies: ['Web applications', 'TypeScript', 'API integration', 'Device management'],
    contexts: [
      'Administrators managing connected devices',
      'Organizations, users, permissions, and licenses',
    ],
    previewFlow: ['Organization scope', 'People and permissions', 'Devices and licenses'],
    lead: "This admin portal manages the organizations, users, devices, and licenses for a remote-assistance service. When an admin assigns a device to a user, it's not just a database update - it changes what operations are available, what licenses are consumed, and what the user can see in the interface. The challenge: make these domain operations explicit and understandable, not just CRUD.",
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: "CRUD that's not really CRUD",
        paragraphs: [
          'Organizations, users, devices, and licenses all need list and edit interfaces. But assigning a device to a user is not the same as changing a display name. A generic CRUD editor would hide the validation rules and consequences that make these operations different.',
          "For example: when you assign a device, you need to check that the organization has available licenses, that the user has the right permissions, that the device isn't already assigned. These aren't just validation rules - they're business logic that needs to be visible and understandable to the admin.",
          'I reused tables, filters, dialogs, and list/detail patterns, but kept operation-specific validation and API handling in the features. This meant more code than a universal editor, but device assignments and license changes were easier to review because their validation stayed close to the operation.',
        ],
      },
      {
        id: 'organization-scope',
        label: 'The architecture',
        title: 'Organization scope as part of the workflow',
        paragraphs: [
          "People, groups, devices, and licenses form a hierarchy. You can't understand a device without knowing which organization it belongs to and what permissions apply. The challenge: make this hierarchy visible in the UI without making every page a nested tree view.",
          'I treated organization scope as part of the workflow, not just a filter. When you select an organization, the navigation, lists, and available actions all update to reflect that scope. Device and user operations retain their context rather than depending on a label above a generic form.',
          "The trade-off: organizational hierarchy complicates navigation and access rules. The frontend presents available operations, but the API must check organization and permissions for each request. This means more validation, but it also means the UI can't show operations that the user isn't allowed to perform.",
        ],
      },
      {
        id: 'error-handling',
        label: 'Error handling',
        title: 'Make failed updates understandable',
        paragraphs: [
          'Admin screens sit over APIs and device state that can disagree with user expectations. An ambiguous failure leaves admins unsure whether an assignment or license update took effect. Did the device get assigned? Did the license get consumed? Is it safe to retry?',
          'I built validation, empty states, and failed-update feedback alongside the main editing flow. The key: distinguish between "domain operation rejected" (e.g., no available licenses) and "request failed" (e.g., network error). These require different recovery actions.',
          'The impact: automated file transfers reduced manual handling by 80%. Dockerized media-processing services reduced downtime by 10%. Failed updates now tell administrators whether an operation succeeded and what to do next.',
        ],
      },
    ],
    references: [
      {
        label: 'HTTP response status codes',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      },
      {
        label: 'OWASP authorization guidance',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      },
      {
        label: 'Form notifications',
        url: 'https://www.w3.org/WAI/tutorials/forms/notifications/',
      },
    ],
    related: [
      {
        label: 'Visual workflows for field operations',
        path: '/case-studies/device-workflow-builder',
      },
      {
        label: 'White-label restaurant management platform',
        path: '/case-studies/restaurant-platform',
      },
    ],
  },
  {
    slug: 'device-workflow-builder',
    title: 'Visual Workflow Builder for Field Operations',
    category: 'Workflow Automation',
    summary:
      'Built a visual workflow editor where teams create operational procedures with steps, branches, and loops, then execute them on Android devices. The hard part: making sure the web editor and Android executor interpret the same workflow the same way, even when the device goes offline.',
    technologies: ['Graph traversal', 'Web applications', 'Kotlin', 'Android', 'Realm'],
    contexts: [
      'Teams creating operational procedures',
      'Field operators executing workflows on mobile devices',
    ],
    previewFlow: ['Web-authored graph', 'Branches and cycles', 'Android execution context'],
    lead: 'Teams use the web editor to create operational procedures: inspection checklists, maintenance routines, safety protocols. These workflows can have branches ("if valve pressure > 100, do X") and loops ("repeat until temperature stabilizes"). The challenge: the web editor and Android executor must interpret the same workflow identically, even when the device loses connectivity.',
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: 'Canvas vs execution',
        paragraphs: [
          'A canvas can display convincing arrows even when the stored procedure contains missing targets or disconnected paths. If the editor and executor interpret different representations, a visually valid workflow may not run as its author expects.',
          'The web editor is a visual tool: drag nodes, draw arrows, set conditions. But the Android executor needs a precise graph structure: nodes with IDs, transitions with conditions, entry and exit points. The challenge: make sure the visual representation matches the execution model.',
          "I built workflow-building and traversal logic around a graph of steps and transitions. The editor is a view of that model, not the model itself. When you save a workflow, you're saving the graph, not the canvas state.",
        ],
      },
      {
        id: 'cycles',
        label: 'Handling loops',
        title: 'Support intentional loops without infinite loops',
        paragraphs: [
          'Some procedures legitimately repeat until a condition changes: "check temperature, if not stable, wait 5 minutes, check again." Rejecting every cycle would remove that capability. Following every edge without explicit semantics can trap the operator in endless repetition.',
          'I treated cycles as a domain requirement, not a bug. The graph model supports loops, but each loop must have an exit condition. The executor tracks iteration count and can break out if a loop runs too many times (configurable per workflow).',
          'Self-loops, two-node cycles, and disconnected branches are useful test cases because they expose errors that long linear examples miss. I built a test suite that generates random graphs with cycles and verifies the executor handles them correctly.',
        ],
      },
      {
        id: 'offline-execution',
        label: 'Offline execution',
        title: 'Carry workflows into Android execution',
        paragraphs: [
          'Field operators often work in areas with no connectivity. The Android app needs to execute workflows offline, then sync results when connectivity returns. The challenge: the workflow definition is authored on the web and consumed from device-held data.',
          "I used Realm for local storage on Android. When a workflow is published on the web, it's synced to the device's Realm database. The executor reads from this local copy, not from the network.",
          'The tricky part: versioning. If a workflow is updated on the web while a device is offline, the device might have an old version. I implemented version checks: when the device reconnects, it compares its workflow version with the server version and downloads updates if needed. A partially updated definition must not leave steps pointing to missing or incompatible transitions.',
          'Impact: reduced workflow configuration time by 50%. Supported approximately 100 client organizations.',
        ],
      },
    ],
    references: [
      {
        label: 'Kotlin collections overview',
        url: 'https://kotlinlang.org/docs/collections-overview.html',
      },
      {
        label: 'Android offline-first data layers',
        url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      },
      {
        label: 'Realm Kotlin documentation',
        url: 'https://github.com/realm/realm-kotlin',
      },
      {
        label: 'Directed graphs and cycles',
        url: 'https://algs4.cs.princeton.edu/42digraph/',
      },
    ],
    related: [
      {
        label: 'White-label restaurant management platform',
        path: '/case-studies/restaurant-platform',
      },
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
    ],
    image: {
      src: '/images/work/products/device-workflows.png',
      alt: 'Workflow editor showing graph with branches and loops',
      caption: 'Visual workflow editor with graph-based procedures',
      width: 1157,
      height: 1500,
    },
  },
  {
    slug: 'restaurant-platform',
    title: 'White-label Restaurant Management Platform',
    category: 'Multi-tenant SaaS',
    summary:
      'Built a restaurant management platform that serves multiple restaurant chains from a single codebase. Each chain gets its own branding, menu structure, and operational workflows - without forking the code. The hard part: making the system flexible enough to handle different restaurant types (fast food, fine dining, delivery-only) while keeping the core logic maintainable.',
    technologies: ['Angular', 'NestJS', 'MongoDB', 'Stripe', 'JWT'],
    contexts: [
      'Restaurant chains managing multiple locations',
      'Different restaurant types with unique operational needs',
    ],
    previewFlow: ['Tenant configuration', 'Menu and order management', 'Payment integration'],
    lead: 'This platform serves multiple restaurant chains from a single Angular/NestJS codebase. Each chain configures its own branding, menu structure, payment providers, and operational workflows. The challenge: support fast food (quick orders, combo deals), fine dining (reservations, complex menus), and delivery-only (no dine-in, driver tracking) - all from the same system without code forks.',
    scopeNote: '',
    sections: [
      {
        id: 'problem',
        label: 'The problem',
        title: 'One codebase, many restaurant types',
        paragraphs: [
          "Restaurant chains have different needs. Fast food wants quick ordering with combo deals and upsells. Fine dining needs reservations, complex menus with modifiers, and table management. Delivery-only doesn't have dine-in at all - they need driver tracking and delivery zone management.",
          "If you hardcode each restaurant type, you end up with three separate codebases. If you try to make one system do everything, you end up with a mess of feature flags and conditional logic that's impossible to maintain.",
          'The solution: build a flexible core with configurable modules. The core handles authentication, orders, payments, and basic CRUD. Each restaurant type is a configuration that enables/disables modules and sets default behaviors.',
        ],
      },
      {
        id: 'architecture',
        label: 'The architecture',
        title: 'Multi-tenant with tenant-specific configuration',
        paragraphs: [
          'Each restaurant chain is a "tenant" with its own subdomain (chain.restaurant-platform.com), branding, and configuration. The Angular frontend loads tenant-specific themes and feature flags on startup. The NestJS backend uses tenant context to load the right configuration for each request.',
          "MongoDB stores tenant data in separate databases (not just separate collections) for data isolation. This means a bug in one tenant's code can't corrupt another tenant's data. It also makes it easy to backup/restore individual tenants.",
          'The menu system is fully configurable: categories, items, modifiers, combos, pricing rules. Each tenant defines their own menu structure. The order flow adapts based on restaurant type: fast food shows combo suggestions, fine dining shows reservation status, delivery-only shows delivery ETA.',
        ],
      },
      {
        id: 'payments',
        label: 'Payment integration',
        title: 'Stripe integration with tenant-specific providers',
        paragraphs: [
          'Each tenant can configure their own Stripe account, payment methods, and refund policies. The platform handles the Stripe integration, but tenants control their own money flow. This means the platform never touches the actual payment processing - it just orchestrates the flow.',
          'The tricky part: handling payment failures. A failed payment for a reservation is different from a failed payment for a delivery order. The system needs to handle retries, refunds, and chargebacks differently based on the operation type.',
          'I built a state machine for order/payment flow that tracks the exact state of each transaction. This makes it possible to retry failed payments without double-charging, and to handle partial refunds correctly.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular HTTP requests',
        url: 'https://angular.dev/guide/http/making-requests',
      },
      {
        label: 'Node.js asynchronous flow control',
        url: 'https://nodejs.org/en/learn/asynchronous-work/asynchronous-flow-control',
      },
      {
        label: 'OWASP transaction authorization',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html',
      },
      {
        label: 'Idempotent HTTP operations',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
      },
    ],
    related: [
      {
        label: 'Video Consultation Platform for Public Services',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'AI Agents for Retail and E-commerce',
        path: '/case-studies/ai-product-engineering',
      },
      {
        label: 'White-label Restaurant Platform',
        path: '/projects/white-label-restaurant',
      },
    ],
  },
];
