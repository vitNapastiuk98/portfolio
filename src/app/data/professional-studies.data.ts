import type { ProfessionalStudy } from '../models/professional-study.models';

export const professionalStudies: readonly ProfessionalStudy[] = [
  {
    slug: 'real-time-systems',
    title: 'Digital public-service appointments',
    category: 'Public-service video consultations',
    featured: true,
    summary:
      'A video-consultation platform where citizens meet public-service operators remotely. Built device management, reconnection logic, and telemetry that reduced bug diagnosis time by 75%.',
    technologies: [
      'Angular',
      'TypeScript',
      'Dependency injection',
      'Azure Communication Services',
      'SignalR',
    ],
    contexts: [
      'Citizens and public-service operators',
      'Remote appointments, document exchange and session management',
    ],
    previewFlow: [
      'Shared feature layer',
      'Abstract service contracts',
      'Separate backend adapters',
    ],
    lead: 'Citizens use the platform to meet a public-service operator by video, share documents and complete an appointment remotely. The Angular frontend serves both Internet and Intranet environments, with shared screens and separate backend integrations.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The service',
        title: 'An online service desk for citizens',
        paragraphs: [
          'The platform connects citizens with public-service operators for scheduled video consultations. Participants share audio, video, screens, and documents during appointments.',
          'I built device selection, camera controls, picture-in-picture, background replacement, and connection status indicators. The interface shows what is active and helps users recover when something stops working.',
        ],
      },
      {
        id: 'solution',
        label: 'Backend adapters',
        title: 'One frontend for two backends',
        paragraphs: [
          'The same consultation screens had to work against separate Internet and Intranet backends with different APIs. Putting backend selection inside each component would have spread infrastructure differences through the UI.',
          'I created shared abstract services with separate Internet and Intranet implementations, using Angular dependency injection to supply the right implementation. The consultation screens work against one application-facing contract.',
          'Outcome: Zero backend-specific code in the UI components. Trade-off: every contract change requires updating both adapter implementations.',
        ],
      },
      {
        id: 'media-and-events',
        label: 'Call state',
        title: 'Separate call connectivity from appointment state',
        paragraphs: [
          'Audio and video can remain connected while a document upload fails or an operator action is delayed. Treating media connectivity as the state of the entire appointment gives users misleading feedback.',
          'I integrated Azure Communication Services for media and SignalR for application events. Media connectivity is separate from appointment state, so a connected call does not mean a completed document exchange.',
          'Result: Users see accurate status for each channel. Recovery actions are specific to what actually failed.',
        ],
      },
      {
        id: 'device-transitions',
        label: 'Device changes',
        title: 'Handle device changes during the call',
        paragraphs: [
          'Microphones disconnect, users revoke screen-sharing permission, cameras change mid-call. Controls that only reflect initial setup become inaccurate while the appointment is active.',
          'I built device switching, screen sharing, picture-in-picture, background replacement, and reconnect handling. The UI stays aligned with media events and explains the current state and available recovery actions.',
          'Impact: Added Application Insights telemetry that reduced bug diagnosis and resolution time by 75%. Mid-call failures that were previously difficult to reproduce became traceable.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular — hierarchical dependency injection',
        url: 'https://angular.dev/guide/di/hierarchical-dependency-injection',
      },
      {
        label: 'Azure Communication Services — calling SDK overview',
        url: 'https://learn.microsoft.com/en-us/azure/communication-services/concepts/voice-video-calling/calling-sdk-features',
      },
      {
        label: 'ASP.NET Core SignalR — JavaScript client',
        url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/javascript-client',
      },
    ],
    related: [
      {
        label: 'AI assistants for business websites',
        path: '/case-studies/ai-product-engineering',
      },
      {
        label: 'Shared design system for public services',
        path: '/case-studies/design-systems',
      },
    ],
    image: {
      src: '/images/work/products/consultation-interface.jpg',
      alt: 'Video consultation interface with document exchange and call controls',
      caption: 'Consultation and document exchange · public user guide',
      width: 1278,
      height: 597,
    },
  },
  {
    slug: 'ai-product-engineering',
    title: 'AI assistants for business websites',
    category: 'Embeddable AI product',
    featured: true,
    summary:
      'An embeddable assistant platform with RAG-backed responses and generative UI. Reduced integration effort by 90% through Angular Elements and Shadow DOM isolation.',
    technologies: [
      'Angular',
      'TypeScript',
      'Angular Elements',
      'Web Components',
      'Structured outputs',
      'Shadow DOM',
    ],
    contexts: [
      'Website visitors and businesses embedding assistants',
      'Conversational guidance, structured content and controlled business actions',
    ],
    previewFlow: [
      'Structured assistant response',
      'Known UI renderer',
      'Controlled business action',
    ],
    lead: 'This embeddable assistant helps website visitors find information, compare products and complete guided tasks. Structured responses can display forms and other interactive content, with business actions restricted to capabilities supported by the application.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The assistant',
        title: 'A conversation that can become a useful next step',
        paragraphs: [
          'The platform supports assistants for helping visitors, presenting products, and guiding tasks. Instead of limiting responses to prose, it renders different kinds of content and inputs as part of the conversation.',
          'I architected a schema-driven generative UI supporting 10 interactive content types (charts, tables, cards, actionable controls). Assistants are packaged for embedding into third-party websites via HTML and JavaScript snippets.',
        ],
      },
      {
        id: 'solution',
        label: 'Response rendering',
        title: 'Render structured responses with known components',
        paragraphs: [
          'The challenge: turn changing assistant responses into a usable interface. Hardcoding every response as a page would not scale; arbitrary generated HTML would give up control over behavior and accessibility.',
          'I designed a typed renderer registry that maps structured assistant responses to known Angular components. TypeScript defines the frontend contracts; model responses require runtime validation.',
          'Outcome: The assistant can compose task-specific interfaces from 10 content types. Trade-off: each new response type requires a schema and renderer, but this gives the team control over layout, keyboard behavior, and exposed actions.',
        ],
      },
      {
        id: 'action-boundary',
        label: 'Business actions',
        title: 'Keep proposed actions separate from execution',
        paragraphs: [
          'A plausible assistant response may suggest an unsupported operation, and users may revise or cancel decisions. Conflating generated intent with an executable command would make business behavior unpredictable.',
          'I defined 5 business action categories and 20 documented AI interaction scenarios across inventory, sales, pricing, and decision support. The frontend keeps proposed actions separate from execution, representing confirmation, cancellation, loading, errors, and revision as explicit conversation steps.',
          'Result: Invalid model output, unsupported actions, and failed backend requests produce different user-facing responses. Users can correct, retry, or cancel with full context preserved.',
        ],
      },
      {
        id: 'embedding',
        label: 'Embedding',
        title: 'Embed the assistant as a custom element',
        paragraphs: [
          'The assistant runs inside third-party websites that do not share its Angular architecture. A direct dependency on those internals would make every integration a separate frontend project.',
          'I packaged the assistant with Angular Elements and used Shadow DOM to isolate markup and styles. Host-page CSS selectors cannot change the internal interface, and component styles do not leak into the page.',
          'Impact: Reduced integration effort by 90%. Websites integrate via HTML and JavaScript snippets instead of Angular dependencies. The embedded interface stays consistent across different host websites.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular — custom elements',
        url: 'https://angular.dev/guide/elements',
      },
      {
        label: 'TypeScript — narrowing and discriminated unions',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
      },
      {
        label: 'MDN — Shadow DOM encapsulation',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM',
      },
      {
        label: 'OpenAI — structured outputs',
        url: 'https://platform.openai.com/docs/guides/structured-outputs',
      },
      {
        label: 'OpenAI — function calling and tool execution',
        url: 'https://platform.openai.com/docs/guides/function-calling',
      },
      {
        label: 'Microsoft — retrieval-augmented generation',
        url: 'https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview',
      },
    ],
    related: [
      {
        label: 'Shared design system for public services',
        path: '/case-studies/design-systems',
      },
      {
        label: 'Personal portal for public services',
        path: '/case-studies/angular-enterprise-architecture',
      },
    ],
    image: {
      src: '/images/work/products/assistant-catalogue.png',
      alt: 'The public AI product catalogue showing available and planned business assistants',
      caption: 'Public agent catalogue · product website',
      width: 1080,
      height: 570,
    },
  },
  {
    slug: 'design-systems',
    title: 'Shared design system for public services',
    category: 'Shared UI infrastructure',
    featured: true,
    summary:
      'A Lit-based Web Component library with Angular integrations used across 400+ projects. Built keyboard-first accessibility into every control from day one.',
    technologies: [
      'Lit',
      'Web Components',
      'Angular',
      'TypeScript',
      'HttpBackend',
      'Accessibility',
    ],
    contexts: [
      'Teams building public-service applications',
      'Reusable components, accessibility and framework integration',
    ],
    previewFlow: ['Consumer application', 'Angular integration', 'Web Component API'],
    lead: 'The library builds on an existing public-sector design system. Lit-based Web Components provide shared controls, while dedicated Angular libraries support the framework versions used by different teams.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The library',
        title: 'Shared building blocks for everyday services',
        paragraphs: [
          'The library provides notifications, pagination, dropdowns, expandable panels, cards, progress indicators, dialogs, autocomplete, and shared headers/footers. Applications compose these into their own service workflows.',
          'I built on the existing design system citizen-centered guidance and web kit. The team created a Lit-based Web Component library with dedicated Angular libraries for the different Angular versions used by consuming applications.',
          'Scale: The component library is used across 400+ projects in the public-sector ecosystem.',
        ],
      },
      {
        id: 'solution',
        label: 'Framework support',
        title: 'Shared controls, version-specific Angular libraries',
        paragraphs: [
          'Challenge: shared controls had to work across applications using different Angular versions. The existing web kit supplied design rules, but applications still needed reusable behavior and framework integration.',
          'I built Lit-based Web Components with properties, events, and reactive updates. Dedicated Angular libraries handle framework-specific integration for each supported version.',
          'Outcome: Sharing the underlying control reduces duplication across 400+ projects. Trade-off: each Angular integration must handle reactive properties, event payloads, forms, and lifecycle for its version.',
        ],
      },
      {
        id: 'accessibility-first',
        label: 'Accessibility',
        title: 'Build keyboard and screen-reader behavior into the controls',
        paragraphs: [
          'A dialog or autocomplete can look correct and still be unusable with a keyboard or screen reader. Repeating that component across applications repeats the defect.',
          'I treated keyboard interaction, semantics, accessible names, and focus behavior as requirements from the start. Native semantics are used where possible; custom interaction behavior is part of the component contract.',
          'Impact: Accessibility is built into the library rather than left to each consuming application. Focus order and keyboard behavior are part of compatibility: changing them can break existing workflows even when the component looks the same.',
        ],
      },
      {
        id: 'typed-contracts',
        label: 'TypeScript APIs',
        title: 'Use TypeScript to define supported component usage',
        paragraphs: [
          'Reusable components have inputs, outputs, and configurations. Weakly typed values push mistakes into runtime, where an invalid option fails differently in every application.',
          'I used TypeScript to define component properties, event payloads, and configurations. Exposing types through Angular libraries lets consumers catch incorrect usage during development.',
          'Result: Compile-time types catch incorrect values and event handling. Trade-off: data from JSON or JavaScript still needs runtime validation; compile-time types cannot check it.',
        ],
      },
      {
        id: 'http-isolation',
        label: 'HTTP requests',
        title: 'Bypass host interceptors for external resources',
        paragraphs: [
          'Host applications apply authentication and URL rewriting through HttpClient interceptors. Library requests for external resources can be unintentionally changed by policies intended for the host APIs.',
          'I used an HttpClient constructed with HttpBackend for external-resource requests. This keeps API-specific authentication and URL transformations from being applied to library requests.',
          'Trade-off: this also skips logging, retries, and error handling from interceptors. Requests using this path need explicit decisions about which behaviors to provide separately.',
        ],
      },
    ],
    references: [
      {
        label: 'Lit — reactive properties',
        url: 'https://lit.dev/docs/components/properties/',
      },
      {
        label: 'Angular — HttpBackend',
        url: 'https://angular.dev/api/common/http/HttpBackend',
      },
      {
        label: 'Angular — HTTP interceptors',
        url: 'https://angular.dev/guide/http/interceptors',
      },
      {
        label: 'TypeScript — everyday types',
        url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
      },
      {
        label: 'W3C WAI-ARIA Authoring Practices — patterns',
        url: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
      },
    ],
    related: [
      {
        label: 'Personal portal for public services',
        path: '/case-studies/angular-enterprise-architecture',
      },
      {
        label: 'Grant and benefit application platform',
        path: '/case-studies/workflow-architecture',
      },
    ],
    image: {
      src: '/images/work/products/design-system.png',
      alt: 'Official design-system illustration of two people navigating with a map',
      caption: 'Official design-system illustration',
      width: 2880,
      height: 691,
    },
  },
  {
    slug: 'angular-enterprise-architecture',
    title: 'Personal portal for public services',
    category: 'Multi-service public portal',
    summary:
      'An authenticated portal aggregating personal information, notifications, and pension contribution records. Rebuilt ground-up with OnPush change detection and typed generic sections.',
    technologies: ['Angular', 'TypeScript', 'Router', 'Web Components', 'OnPush', 'Generics'],
    contexts: [
      'Citizens accessing their personal public-service area',
      'Shared dashboard, service navigation and contribution records',
    ],
    previewFlow: ['Shared portal shell', 'Permission-aware navigation', 'Service-owned behavior'],
    lead: 'This authenticated portal brings personal information, notifications and public services into a shared dashboard. The rebuild preserved existing service integrations while improving navigation and interface consistency.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The portal',
        title: 'One personal area, several service journeys',
        paragraphs: [
          'The reserved area provides a common shell and dashboard where users reach their available services. The experience stays recognizable as people move between personal information, notifications, tools, and service-specific views.',
          'Ground-up rebuild supporting existing integrations: native Angular views, shared libraries, Web Components, and embedded experiences.',
        ],
      },
      {
        id: 'solution',
        label: 'Service integration',
        title: 'Give the portal a clear responsibility',
        paragraphs: [
          'Challenge: the portal must present a coherent authenticated area while existing services retain different data models, permissions, and release lifecycles. Rebuilding the shell cannot require every integrated service to be rewritten.',
          'I built the Angular shell as a composition layer for layout, routes, dashboard navigation, and permission-aware presentation. Service-specific behavior stays in its own integration. Navigation derives from entitlement data instead of separate menu lists.',
          'Result: the shell uses permissions to present relevant navigation while each service backend remains responsible for authorization. Trade-off: the shell must accommodate existing routing and embedded services.',
        ],
      },
      {
        id: 'typed-domain-sections',
        label: 'Typed sections',
        title: 'Keep contribution domains strongly typed',
        paragraphs: [
          'Challenge: different pension domains need distinct data types and filters. One large component with a branch for every domain would couple unrelated rendering and validation rules.',
          'I used a generic section-component pattern to share filtering and rendering mechanics. Domain-specific TypeScript types stay in concrete sections, connected through typed section keys.',
          'Outcome: precise types inside each section; weaker typing confined to the dynamic component registry.',
        ],
      },
      {
        id: 'responsive-routing',
        label: 'Responsive navigation',
        title: 'Same route for desktop tabs and mobile selection',
        paragraphs: [
          'Problem: desktop tabs and mobile selectors drift apart when each maintains its own selected section. Dense filtered data makes implicit rendering and in-place state mutation harder to reason about.',
          'I used Angular child routes as the selection model for both desktop tabs and mobile selector. OnPush makes rendering boundaries explicit, with state updates propagated through new references and reactive values.',
          'Trade-off: route table, section registry, and available data must agree. Focus, browser history, and scroll behavior must remain consistent when users switch sections.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular — define routes',
        url: 'https://angular.dev/guide/routing/define-routes',
      },
      {
        label: 'Angular — skipping component subtrees',
        url: 'https://angular.dev/best-practices/skipping-subtrees',
      },
      {
        label: 'Angular — NgComponentOutlet',
        url: 'https://angular.dev/api/common/NgComponentOutlet',
      },
      {
        label: 'TypeScript — generics',
        url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
      },
    ],
    related: [
      {
        label: 'Grant and benefit application platform',
        path: '/case-studies/workflow-architecture',
      },
      {
        label: 'Remote assistance for field teams',
        path: '/case-studies/computer-vision',
      },
    ],
    image: {
      src: '/images/work/products/personal-portal.jpg',
      alt: 'Personal service portal with navigation, notifications and an appointment reminder',
      caption: 'Personal-area notification centre · public user guide',
      width: 1056,
      height: 659,
    },
  },
  {
    slug: 'workflow-architecture',
    title: 'Grant and benefit application platform',
    category: 'Configurable administrative workflows',
    summary:
      'A configuration-driven platform for citizen grant applications. Reduced workflow configuration time by 50% through dynamic forms and JSON-based process definitions.',
    technologies: [
      'Angular',
      'TypeScript',
      'Angular Formly',
      'Reactive forms',
      'JSON configuration',
    ],
    contexts: [
      'Citizens applying for grants and staff reviewing submissions',
      'Configured application journeys, dynamic forms and administrative review',
    ],
    previewFlow: [
      'Process configuration',
      'Dynamic form rendering',
      'Application and review workflow',
    ],
    lead: 'Grant and benefit calls differ in who can apply, which questions are asked and what evidence is required. The platform supports those variations through configurable application journeys, with citizen-facing submission and administrative review workflows.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'From available grant to completed application',
        paragraphs: [
          'Citizens work through information required by particular grant or benefit calls. Journeys contain eligibility questions, attachments, conditional fields, and several steps before submission.',
          'Staff review applications in an administrative assessment workflow. The two experiences share a process but serve different tasks: entering an application and evaluating it.',
        ],
      },
      {
        id: 'solution',
        label: 'Configured forms',
        title: 'Describe grant variations through configuration',
        paragraphs: [
          'Challenge: each grant changes eligibility questions, attachments, field rules, and step order. Dedicated Angular implementations for every call would duplicate controls and couple administrative changes to frontend releases.',
          'I built configuration-driven frontend using Angular Formly to map backend field definitions to reusable controls. Reactive forms manage values and validation. Step orchestration is separate from field rendering.',
          'Impact: Reduced workflow configuration time by 50%. New grants can be configured without frontend code changes. Trade-off: new field types still require frontend support; the schema needs clear supported controls and rules.',
        ],
      },
      {
        id: 'conditional-data',
        label: 'Conditional answers',
        title: 'Keep answers consistent when branches change',
        paragraphs: [
          'Problem: changing an earlier answer can remove later questions or change their requirements. Visual visibility alone cannot establish whether previously entered values belong in the submission.',
          'I treated conditional questions and cross-field dependencies as workflow behavior, not just visibility rules. Validation and submitted answers stay consistent with the process as users change earlier responses or move between steps.',
          'Trade-off: whether a hidden answer should be retained or cleared depends on the process. Backwards navigation, conditional requirements, and backend errors all need to be handled against those rules.',
        ],
      },
      {
        id: 'shared-controls',
        label: 'Shared controls',
        title: 'Share form controls across different workflows',
        paragraphs: [
          'Challenge: configurable platforms can drift into hundreds of special field exceptions. They can also mistake the staff review workflow for the same interaction as citizen input.',
          'I reused design-system inputs, error presentation, and step indicators with deliberate extensions for domain-specific fields. Citizen input journey is distinct from staff review interface because the two roles work with the same application differently.',
          'Trade-off: domain-specific fields need deliberate extensions. Too many exceptions make the schema hard to understand; unrestricted executable rules make validation and accessibility harder to maintain.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular Formly — getting started',
        url: 'https://formly.dev/docs/guide/getting-started/',
      },
      {
        label: 'Angular — reactive forms',
        url: 'https://angular.dev/guide/forms/reactive-forms',
      },
      {
        label: 'W3C WAI — form validation',
        url: 'https://www.w3.org/WAI/tutorials/forms/validation/',
      },
    ],
    related: [
      {
        label: 'Remote assistance for field teams',
        path: '/case-studies/computer-vision',
      },
      {
        label: 'Service portal for professional intermediaries',
        path: '/case-studies/intermediary-service-application',
      },
    ],
    image: {
      src: '/images/work/products/grant-platform.png',
      alt: 'Grant application platform showing available benefits and application entry points',
      caption: 'Available grants and application entry points · public user guide',
      width: 1198,
      height: 832,
    },
  },
  {
    slug: 'computer-vision',
    title: 'Remote assistance for field teams',
    category: 'Remote assistance and computer vision',
    featured: true,
    summary:
      'A collaboration platform with SIFT-based annotation tracking. Achieved 90% object re-detection accuracy after objects leave and re-enter view. Reduced session initialization by 40%.',
    technologies: ['WebRTC', 'OpenVidu', 'Kurento', 'OpenCV', 'ARKit', 'ARCore', 'SIFT', 'Kotlin'],
    contexts: [
      'Field operators and remote technical experts',
      'Live video, visual guidance and smart-glasses integration',
    ],
    previewFlow: ['Selected image region', 'Feature correspondence', 'Reprojected annotation'],
    lead: 'The platform connects field operators with remote experts through live video. Experts mark objects in the camera view to guide tasks, while operators use mobile devices or smart glasses.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The product',
        title: 'Let an expert work through the operators point of view',
        paragraphs: [
          'The product combines remote video collaboration with visual-assistance tools. Operators use camera-equipped devices; remote experts follow the live feed and use the web interface to guide activity.',
          'I built web and video workflows, Android integration, image processing, and annotations. The stack included WebRTC/OpenVidu, Kurento, OpenCV, face obscuring, and feature-based tracking.',
          'Impact: Reduced session initialization time by 40% and connection failures by 30%.',
        ],
      },
      {
        id: 'solution',
        label: 'Annotation tracking',
        title: 'Track annotations across camera movement',
        paragraphs: [
          'Challenge: annotations drawn over components stop identifying them when the camera moves. Fixed pixel positions preserve appearance but lose meaning.',
          'I built feature-search logic using OpenCV and SIFT to extract points and match them across frames. With reliable correspondence, the system reprojects annotations into new views instead of leaving them at fixed screen positions.',
          'Result: Achieved 90% object re-detection accuracy after objects leave and re-enter view. Trade-off: SIFT matching depends on visible texture; blur, lighting changes, and occlusion reduce useful matches, so tracking must account for uncertainty.',
        ],
      },
      {
        id: 'search-region',
        label: 'Feature selection',
        title: 'Expand the search region for small targets',
        paragraphs: [
          'Problem: narrow selections contain few distinctive feature points. Searching only inside them can fail even when surrounding context is useful.',
          'I expanded the search region when small selections contained too few features. The search area is separate from the annotation: the user shape identifies the target; surrounding image provides tracking context.',
          'Trade-off: more context improves matching but adds processing and unrelated features. The search area needs enough detail to track the target without letting unrelated surfaces dominate.',
        ],
      },
      {
        id: 'media-pipeline',
        label: 'Video processing',
        title: 'Balance video processing with call responsiveness',
        paragraphs: [
          'Challenge: streaming, image processing, and overlay updates share the latency budget of a real conversation. Face obscuring and annotation tracking add work to a product coordinating web participants and camera devices.',
          'I built WebRTC/OpenVidu video workflows, Kurento/OpenCV processing, and Kotlin/Android integration. Camera, input, and processing differences are in platform-specific integrations.',
          'Trade-off: image matching and native spatial tracking depend on different device capabilities. Extra processing adds delay, so effects must be weighed against call responsiveness and tracking-loss handling.',
        ],
      },
    ],
    references: [
      {
        label: 'OpenCV — introduction to SIFT',
        url: 'https://docs.opencv.org/4.x/da/df5/tutorial_py_sift_intro.html',
      },
      {
        label: 'OpenVidu — documentation',
        url: 'https://docs.openvidu.io/en/stable/',
      },
      {
        label: 'Kurento — documentation',
        url: 'https://doc-kurento.readthedocs.io/en/latest/',
      },
      {
        label: 'Apple — ARKit',
        url: 'https://developer.apple.com/documentation/arkit',
      },
      {
        label: 'Google — ARCore fundamentals',
        url: 'https://developers.google.com/ar/develop/fundamentals',
      },
    ],
    related: [
      {
        label: 'Service portal for professional intermediaries',
        path: '/case-studies/intermediary-service-application',
      },
    ],
    image: {
      src: '/images/work/products/remote-assistance.png',
      alt: 'Official remote-assistance product visual showing its live collaboration interface',
      caption: 'Live collaboration interface · official product visual',
      width: 988,
      height: 606,
    },
  },
  {
    slug: 'intermediary-service-application',
    title: 'Service portal for professional intermediaries',
    category: 'Authenticated intermediary application',
    summary:
      'An authenticated workspace with Signals-based navigation state, derived breadcrumbs/tabs, and clear route responsibilities between guards, resolvers, and interceptors.',
    technologies: ['Angular', 'Standalone components', 'Signals', 'Router', 'RxJS'],
    contexts: [
      'Professional intermediaries working with public services',
      'Authenticated operations, shared navigation and permission-aware views',
    ],
    previewFlow: ['Route boundary', 'Required view data', 'Shared navigation state'],
    lead: 'The application supports professional users who work across related public-service operations. It provides a shared authenticated workspace with consistent navigation, while individual features retain the data and behavior needed for their own tasks.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The application',
        title: 'A coherent workspace for related operations',
        paragraphs: [
          'The application surrounds its service views with shared headers, footers, breadcrumbs, side navigation, and tabs. These elements help users understand where they are and move between related operations.',
          'Angular frontend uses standalone components for feature composition, Signals for navigation state, and Router for access checks and view data.',
        ],
      },
      {
        id: 'solution',
        label: 'Route responsibilities',
        title: 'Separate access checks, route data, and HTTP policies',
        paragraphs: [
          'Problem: authenticated workflows scatter access checks, data loading, and request policies across page components. Views then reconstruct their own prerequisites and show incomplete navigation while loading.',
          'I organized around standalone Angular components with clear route responsibilities: guards for access decisions, resolvers for required view data, interceptors for shared HTTP behavior. The shell handles layout and navigation, not feature operations.',
          'Trade-offs: resolvers can delay navigation if they fetch too much. Guards cannot replace server authorization. Interceptors become difficult to follow if they accumulate feature-specific business rules.',
        ],
      },
      {
        id: 'reactive-navigation',
        label: 'Reactive navigation',
        title: 'Derive breadcrumbs and tabs from shared state',
        paragraphs: [
          'Challenge: breadcrumbs, side navigation, and tabs each maintain separate ideas of the current page. Updating them independently makes stale selections and inconsistent labels likely after route or permission changes.',
          'I used Signals for synchronous navigation state and derived breadcrumbs, side navigation, and tabs from route and application data. RxJS handles asynchronous workflows instead of asking Signals to cover every kind of state.',
          'Result: consistent navigation state across the shell. Trade-off: signals suit synchronous UI relationships; RxJS remains useful for request cancellation and asynchronous coordination.',
        ],
      },
      {
        id: 'route-interaction',
        label: 'Keyboard interaction',
        title: 'Keep navigation usable from the keyboard',
        paragraphs: [
          'Challenge: a correctly selected tab is insufficient if focus, semantics, or browser history do not make the current destination understandable. Reimplementing navigation behavior in each feature repeats integration risks.',
          'I built reusable breadcrumbs, sidebars, and tabs with selected state tied to routing. Features get a consistent navigation model while their labels, destinations, and access requirements stay explicit.',
          'Trade-off: route changes still need to handle loading and focus deliberately. Each feature must supply correct labels, destinations, and selected state.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular — route guards',
        url: 'https://angular.dev/guide/routing/route-guards',
      },
      {
        label: 'Angular — route data resolvers',
        url: 'https://angular.dev/guide/routing/data-resolvers',
      },
      {
        label: 'Angular — Signals',
        url: 'https://angular.dev/guide/signals',
      },
      {
        label: 'RxJS — switchMap',
        url: 'https://rxjs.dev/api/operators/switchMap',
      },
    ],
    related: [
      {
        label: 'Connected-device administration platform',
        path: '/case-studies/connected-device-management',
      },
    ],
  },
  {
    slug: 'connected-device-management',
    title: 'Connected-device administration platform',
    category: 'Enterprise administration',
    summary:
      'An enterprise management portal for organizations, users, devices, and licenses. Reduced manual device handling by 80% through automated file transfers and reduced downtime by 10%.',
    technologies: ['Web applications', 'TypeScript', 'API integration', 'Device management'],
    contexts: [
      'Administrators of connected-device services',
      'Organizations, groups, users, permissions, devices and licenses',
    ],
    previewFlow: ['Organization scope', 'People and permissions', 'Devices and licenses'],
    lead: 'The administration portal manages the organizations, users, groups, devices and licenses behind a remote-assistance service. Screens show who can use each device and which operations are available within an organization.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'Manage the operational side of connected devices',
        paragraphs: [
          'The portal supports administration of organizations, groups, users, permissions, devices, and licenses. Access and device use depend on who belongs to which organization and how the service is configured.',
          'Administrators work across related records: assigning devices, managing users, updating licenses. Shared editing patterns keep tasks familiar while preserving different permissions and validation rules.',
        ],
      },
      {
        id: 'solution',
        label: 'Domain operations',
        title: 'Share editing patterns, keep domain rules visible',
        paragraphs: [
          'Challenge: organizations, users, devices, and licenses all need lists and editing interfaces, but assigning a device is not equivalent to changing a display name. A universal CRUD abstraction hides the validation and consequences that make these operations different.',
          'I reused tables, filters, dialogs, and list/detail patterns while keeping operation-specific validation and API handling in the features. Avoided universal CRUD editor because device assignments and license changes needed their own rules visible.',
          'Trade-off: more code in individual features than a universal editor would require. Device assignments and license changes are easier to review because their validation stays close to the operation.',
        ],
      },
      {
        id: 'organization-context',
        label: 'Organization scope',
        title: 'Keep queries and actions scoped to an organization',
        paragraphs: [
          'Challenge: people, groups, devices, and licenses form a connected hierarchy. A selected entity cannot be understood independently of the organization and permissions under which it is managed.',
          'I treated organization scope as part of the workflow, keeping relationships visible in navigation, lists, and available actions. Device or user operations retain context rather than depend on a label above a generic form.',
          'Trade-off: organizational hierarchy complicates navigation and access rules. Frontend presents available operations; API must check organization and permissions for each request.',
        ],
      },
      {
        id: 'operational-errors',
        label: 'Failed updates',
        title: 'Make failed updates understandable',
        paragraphs: [
          'Challenge: administration screens sit over APIs and device state that can disagree with user expectations. Ambiguous failures leave administrators unsure whether an assignment or license update took effect.',
          'I built validation, empty states, and failed-update feedback alongside the main editing flow. Working across frontend and backend concerns helped distinguish rejected domain operations from failed requests in administrator feedback.',
          'Impact: automated file transfers reduced manual handling by 80%; Dockerized media-processing services reduced downtime by 10%. Failed updates now tell administrators whether an operation succeeded and what to do next.',
        ],
      },
    ],
    references: [
      {
        label: 'MDN — HTTP response status codes',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      },
      {
        label: 'OWASP — authorization guidance',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      },
      {
        label: 'W3C WAI — form notifications',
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
    title: 'Visual workflows for field operations',
    category: 'Graph-based operational workflows',
    summary:
      'A graph-based workflow editor with Android execution. Reduced workflow configuration time by 50% and enabled offline execution with Realm synchronization.',
    technologies: ['Graph traversal', 'Web applications', 'Kotlin', 'Android', 'Realm'],
    contexts: [
      'Teams authoring procedures and operators executing them',
      'Visual workflow authoring, graph traversal and device execution',
    ],
    previewFlow: ['Web-authored graph', 'Branches and cycles', 'Android execution context'],
    lead: 'Teams use the web editor to create operational procedures with steps, branches and loops. Those procedures are then followed on Android devices, so the editor and the device must interpret the same workflow consistently.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The product',
        title: 'Create a procedure and carry it into the field',
        paragraphs: [
          'The web editor represents procedures as connected steps. Workflows can branch or repeat where the operational task requires it rather than being restricted to a fixed checklist.',
          'The connected Android environment uses Realm local storage and introduces synchronization considerations. A procedure saved in the editor must retain its steps and transitions when loaded on a device.',
          'Impact: reduced workflow configuration time by 50%. Supported approximately 100 client organizations.',
        ],
      },
      {
        id: 'solution',
        label: 'Graph model',
        title: 'Make the stored graph the execution model',
        paragraphs: [
          'Challenge: a canvas can display convincing arrows even when the stored procedure contains missing targets or disconnected paths. If the editor and executor interpret different representations, a visually valid workflow may not run as its author expects.',
          'I built workflow-building and traversal logic around a graph of steps and transitions. The editor is a view of that model so the procedure retained its meaning when passed to the Android execution environment.',
          'Trade-off: branches and loops make the editor more useful but also make validation harder. Identifiers, transition targets, and entry/exit behavior must remain consistent in both editor and executor.',
        ],
      },
      {
        id: 'cycles',
        label: 'Loops',
        title: 'Support intentional loops',
        paragraphs: [
          'Challenge: some procedures legitimately repeat until a condition changes. Rejecting every cycle would remove that capability; following every edge without explicit semantics can trap traversal or the operator in endless repetition.',
          'I treated cycles as a domain requirement rather than rejecting them automatically. Traversal accounts for intentional repetition while keeping the meaning of transitions and exits explicit.',
          'Trade-off: loops require clear exit conditions. Self-loops, two-node cycles, and disconnected branches are useful test cases because they expose errors that long linear examples miss.',
        ],
      },
      {
        id: 'device-storage',
        label: 'Device storage',
        title: 'Carry workflows into Android execution',
        paragraphs: [
          'Challenge: Android execution introduces local storage and imperfect connectivity. A procedure can be authored on the web and later consumed from device-held data, so the diagram alone cannot define the execution contract.',
          'I considered the Android/Kotlin execution environment and Realm storage while developing the web workflow model. Steps and transitions remain understandable after storage and transfer, not only while displayed in the editor.',
          'Trade-off: local storage introduces version and synchronization concerns. A partially updated definition must not leave steps pointing to missing or incompatible transitions.',
        ],
      },
    ],
    references: [
      {
        label: 'Kotlin — collections overview',
        url: 'https://kotlinlang.org/docs/collections-overview.html',
      },
      {
        label: 'Android — offline-first data layers',
        url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      },
      {
        label: 'Realm Kotlin — repository and local database documentation',
        url: 'https://github.com/realm/realm-kotlin',
      },
      {
        label: 'Princeton Algorithms — directed graphs and cycles',
        url: 'https://algs4.cs.princeton.edu/42digraph/',
      },
    ],
    related: [
      {
        label: 'White-label restaurant management platform',
        path: '/case-studies/restaurant-platform',
      },
      {
        label: 'Digital public-service appointments',
        path: '/case-studies/real-time-systems',
      },
    ],
    image: {
      src: '/images/work/products/device-workflows.png',
      alt: 'Official workflow product visual showing device login, workflow access and procedures',
      caption: 'Workflow access and procedures on a device · official product visual',
      width: 1157,
      height: 1500,
    },
  },
  {
    slug: 'restaurant-platform',
    title: 'White-label restaurant management platform',
    category: 'White-label full-stack platform',
    summary:
      'A shared Angular and NestJS platform for restaurant operations. Supports multiple businesses through configuration rather than code forks.',
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Authentication', 'Payments', 'Exports'],
    contexts: [
      'Restaurant businesses and their administrative staff',
      'Menu management, account access, payments and reporting',
    ],
    previewFlow: ['Shared product core', 'Restaurant configuration', 'Operational workflows'],
    lead: 'The platform combines menu management, account access, payments and reporting for restaurant businesses. Angular administration interface and Node.js backend share common workflows, with configuration for supported restaurant-specific requirements.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'Support the recurring work of restaurant administration',
        paragraphs: [
          'The product provides an administration environment for managing menus, reviewing operational information, handling authenticated access, and working with payment and reporting features.',
          'As a white-label platform, it serves different businesses through a shared product structure. Restaurant-specific settings sit alongside common workflows rather than requiring a separate application for each customer.',
        ],
      },
      {
        id: 'solution',
        label: 'Configuration',
        title: 'Configure restaurant differences within one product',
        paragraphs: [
          'Challenge: different businesses need their own settings, but a separate code branch per restaurant would make common improvements expensive. Unbounded one-off settings recreate the same maintenance problem inside a single codebase.',
          'I built the Angular administration interface and Node.js APIs for menus, accounts, payments, and reporting. Common workflows stay in the shared product; configuration handles supported restaurant differences.',
          'Trade-off: every option adds combinations to maintain. Shared configuration works best for recurring differences; one-off workflows can be more expensive to support than their initial implementation suggests.',
        ],
      },
      {
        id: 'server-boundaries',
        label: 'Server validation',
        title: 'Keep payment and account decisions on the server',
        paragraphs: [
          'Challenge: payment and account actions can look like ordinary form submissions. Frontend validation and hidden controls cannot establish whether the caller is allowed to perform the operation or access the underlying data.',
          'I kept authentication, payment authorization, and data ownership on the backend, with Angular responsible for interaction and visible workflow state. Screen behavior aligns with the operation the API actually performed.',
          'Trade-off: the UI still needs clear validation and error messages. It must distinguish an accepted request from a completed external operation, particularly when payment or account services respond asynchronously.',
        ],
      },
      {
        id: 'integration-failures',
        label: 'External integrations',
        title: 'Handle failures according to the operation',
        paragraphs: [
          'Challenge: login, payment gateways, and exports depend on systems and formats beyond the immediate screen. Treating every failure as the same generic error makes it difficult to understand whether an operation can be retried or requires correction.',
          'I built reuse around recurring forms, tables, and workflows. Integration-specific behavior stays in the relevant operation rather than forcing login, payment, and export failures through one generic recovery flow.',
          'Trade-off: a failed read and an uncertain payment result need different recovery paths. Retrying can be appropriate for one and unsafe for the other, so shared request handling must preserve the meaning of each operation.',
        ],
      },
    ],
    references: [
      {
        label: 'Angular — HTTP requests and errors',
        url: 'https://angular.dev/guide/http/making-requests',
      },
      {
        label: 'Node.js — asynchronous flow control',
        url: 'https://nodejs.org/en/learn/asynchronous-work/asynchronous-flow-control',
      },
      {
        label: 'OWASP — transaction authorization',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html',
      },
      {
        label: 'MDN — idempotent HTTP operations',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/Idempotent',
      },
    ],
    related: [
      {
        label: 'Digital public-service appointments',
        path: '/case-studies/real-time-systems',
      },
      {
        label: 'AI assistants for business websites',
        path: '/case-studies/ai-product-engineering',
      },
    ],
  },
];
