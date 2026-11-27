import type { ProfessionalStudy } from '../models/professional-study.models';

export const professionalStudies: readonly ProfessionalStudy[] = [
  {
    slug: 'real-time-systems',
    title: 'Digital public-service appointments',
    category: 'Public-service video consultations',
    summary:
      'A video-consultation platform where citizens meet public-service operators, discuss their case and exchange documents without visiting an office.',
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
          'The platform connects a citizen with a public-service operator for a scheduled consultation. During the appointment, participants can speak over audio and video, share their screen and exchange the documents needed to handle the request.',
          'Device selection, microphone and camera controls, picture-in-picture and background replacement support the call. Connection and device status help users see what is active and recover when something stops working.',
        ],
      },
      {
        id: 'solution',
        label: 'Backend adapters',
        title: 'One frontend for two backends',
        paragraphs: [
          'I needed the same consultation screens to work against separate Internet and Intranet backends. Selecting a backend inside each component would have spread infrastructure differences through the UI and error handling.',
          'I introduced shared abstract services and separate Internet and Intranet implementations, then used Angular dependency injection to supply the right implementation. This let me build the consultation screens against one application-facing contract without putting backend selection into each component.',
          'Both adapters have to preserve the same application behavior even when their APIs differ. This keeps backend-specific code out of the screens, but makes provider configuration and checking both integrations part of every contract change.',
        ],
      },
      {
        id: 'media-and-events',
        label: 'Call state',
        title: 'Separate call connectivity from appointment state',
        paragraphs: [
          'Audio and video can remain connected while an application notification is delayed or a business operation fails. Treating media connectivity as the state of the entire appointment gives users misleading feedback.',
          'I integrated Azure Communication Services for audio and video and SignalR for application events. I kept media connectivity separate from appointment state so a connected call would not be mistaken for a completed document exchange or operator action.',
          'Recovery needs to account for both channels. Rejoining a call does not confirm that a document upload or operator action completed, so media status cannot stand in for the state of the appointment.',
        ],
      },
      {
        id: 'device-transitions',
        label: 'Device changes',
        title: 'Handle device changes during the call',
        paragraphs: [
          'A microphone can disappear, a user can revoke screen-sharing permission, or a camera can change during a consultation. Controls that only reflect the initial setup become inaccurate while the appointment is still active.',
          'I worked on device switching, screen sharing, picture-in-picture, background replacement and reconnect handling. I focused on keeping the controls aligned with media events during the call; we used Application Insights to help investigate failures that were difficult to reproduce.',
          'The difficult cases happen mid-call: a disconnected microphone, revoked sharing permission or delayed event. The UI needs to explain the current state and available recovery action while the session is still in progress.',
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
    summary:
      'An embeddable assistant platform that helps website visitors find information, explore products and complete guided tasks through interactive responses.',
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
          'The platform supports assistants for roles such as helping visitors and presenting products. Instead of limiting responses to prose, it can render different kinds of content and inputs as part of the conversation.',
          'Assistants are packaged for embedding into third-party websites. The product combines a shared frontend with RAG-backed assistant behavior, structured responses and business-action contracts, so an interaction can progress across several steps as the visitor provides more information.',
        ],
      },
      {
        id: 'solution',
        label: 'Response rendering',
        title: 'Render structured responses with known components',
        paragraphs: [
          'I needed to turn changing assistant responses into a usable interface. Hardcoding every response as a page would not scale, while arbitrary generated HTML would give up control over behavior and accessibility.',
          'I designed a typed renderer registry that maps structured assistant responses to known Angular components. I chose this approach to keep control of layout and interaction while allowing the assistant to select suitable content. TypeScript defines the frontend contracts; model responses still require runtime validation.',
          'Each new response type requires a schema and a renderer. That adds implementation work, but gives the team control over layout, keyboard behavior and the actions a response can expose.',
        ],
      },
      {
        id: 'action-boundary',
        label: 'Business actions',
        title: 'Keep proposed actions separate from execution',
        paragraphs: [
          'A plausible assistant response may suggest an unsupported operation, and a user may revise or cancel a decision. Conflating generated intent with an executable command would make business behavior unpredictable.',
          'I worked with the backend on a defined set of business-action contracts. In the frontend, I kept proposed actions separate from execution and represented confirmation, cancellation, loading, errors and revision as explicit parts of the conversation.',
          'Invalid model output, an unsupported action and a failed backend request require different responses. The UI must preserve enough context for the user to correct, retry or cancel the step.',
        ],
      },
      {
        id: 'embedding',
        label: 'Embedding',
        title: 'Embed the assistant as a custom element',
        paragraphs: [
          'The assistant needs to run inside third-party websites that do not share its Angular architecture, routing or state. A direct dependency on those internals would make every integration a separate frontend project.',
          'I packaged the assistant with Angular Elements and used Shadow DOM to isolate its markup and styles. This prevented host-page CSS selectors from changing the internal interface and kept component styles from leaking into the page. I exposed configuration, properties and events as the integration API.',
          'The component carries its own styles instead of relying on the host website’s stylesheet. Host applications cannot customize its internal elements with ordinary CSS selectors; supported changes need to go through the component’s public API. This keeps the embedded interface consistent across different websites.',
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
    summary:
      'A library of reusable interface components that gives public-service applications consistent navigation, forms, feedback and accessible interaction across frameworks.',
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
    lead: 'The library builds on an existing public-sector design system and web kit. Lit-based Web Components provide shared controls, while dedicated Angular libraries support the framework versions used by different teams.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The library',
        title: 'Shared building blocks for everyday services',
        paragraphs: [
          'The library includes components such as notifications, pagination, dropdowns, expandable panels, cards, progress indicators, dialogs, autocomplete and shared headers and footers. Applications compose these building blocks into their own service workflows.',
          'The starting point was the existing design system: its citizen-centred design guidance and public web kit supplied the visual language and interface patterns. On top of that foundation, the team built a Lit-based Web Component library and dedicated Angular libraries for the different Angular versions used by consuming applications.',
        ],
      },
      {
        id: 'solution',
        label: 'Framework support',
        title: 'Shared controls, version-specific Angular libraries',
        paragraphs: [
          'I needed to make shared controls work across applications using different Angular versions. The existing web kit supplied the design rules, but the applications still needed reusable behavior and framework integration.',
          'I helped build the Lit-based Web Component library and its Angular integrations on top of the existing design system. I worked on properties, events and reactive updates, with dedicated Angular libraries supporting the versions used by consuming applications.',
          'Sharing the underlying control reduces duplication. Each Angular integration still needs to handle reactive properties, event payloads, forms and lifecycle behavior for its supported version.',
        ],
      },
      {
        id: 'accessibility-first',
        label: 'Accessibility',
        title: 'Build keyboard and screen-reader behavior into the controls',
        paragraphs: [
          'A dialog or autocomplete can look correct and still be unusable with a keyboard or screen reader. Repeating that component across applications repeats the defect and makes each consuming team responsible for finding it.',
          'I treated keyboard interaction, semantics, accessible names and focus behavior as requirements from the start. I used native semantics where possible and made custom interaction behavior part of the component contract, rather than leaving accessibility to each consuming application.',
          'This requires more work when a component is first built, but avoids repeating it in every application. Focus order and keyboard behavior are part of compatibility: changing them can break an existing workflow even when the component looks the same.',
        ],
      },
      {
        id: 'typed-contracts',
        label: 'TypeScript APIs',
        title: 'Use TypeScript to define supported component usage',
        paragraphs: [
          'Reusable components have inputs, outputs and supported configurations. Weakly typed values push mistakes into runtime behavior, where an invalid option or misunderstood event can fail differently in every application.',
          'I used TypeScript to define component properties, event payloads and supported configurations. Exposing those types through the Angular libraries let consumers catch incorrect usage during development instead of discovering it through broken interactions.',
          'These contracts catch incorrect values and event handling in typed applications. Data arriving from JSON or JavaScript still needs runtime validation; compile-time types cannot check it.',
        ],
      },
      {
        id: 'http-isolation',
        label: 'HTTP requests',
        title: 'Bypass host interceptors for external resources',
        paragraphs: [
          'An Angular application can apply authentication, URL rewriting or other policies through HttpClient interceptors. A library request for an external resource can be unintentionally changed by policies intended for the host application’s APIs.',
          'I used an HttpClient constructed with HttpBackend for external-resource requests that needed to bypass the host’s interceptors. This kept API-specific authentication and URL transformations from being applied to those library requests.',
          'This also skips logging, retries, error handling and any other policy supplied by interceptors. Requests using this path therefore need an explicit decision about which of those behaviors to provide separately.',
        ],
      },
      {
        id: 'bounded-customization',
        label: 'Customization',
        title: 'Limit customization to supported design-system patterns',
        paragraphs: [
          'Unlimited styling and behavioral overrides let each application create its own version of a shared control. That undermines consistency and can invalidate assumptions about focus, contrast, layout and interaction.',
          'I limited extension points to variants and composition rules supported by the design system. Consumers could use public properties, events and documented styling options without depending on internal markup or introducing unsupported behavior.',
          'A new interaction pattern needs to be agreed and maintained in the shared library. This takes longer than a local override, but keeps applications aligned and prevents consumers from depending on internal markup.',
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
      'An authenticated portal that brings personal information, notifications and service access into one place, including a unified view of pension contributions.',
    technologies: ['Angular', 'TypeScript', 'Router', 'Web Components', 'OnPush', 'Generics'],
    contexts: [
      'Citizens accessing their personal public-service area',
      'Shared dashboard, service navigation and contribution records',
    ],
    previewFlow: ['Shared portal shell', 'Permission-aware navigation', 'Service-owned behavior'],
    lead: 'This authenticated portal brings personal information, notifications and public services into a shared dashboard. The rebuild had to preserve existing service integrations while improving navigation and the consistency of the interface.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The portal',
        title: 'One personal area, several service journeys',
        paragraphs: [
          'The reserved area provides a common shell and dashboard through which users reach the services available to them. The experience has to remain recognizable as people move between personal information, notifications, tools and service-specific views.',
          'This was a ground-up rebuild with existing integrations to support. Native Angular views, shared libraries, Web Components and embedded experiences all formed part of the surrounding service ecosystem.',
        ],
      },
      {
        id: 'solution',
        label: 'Service integration',
        title: 'Give the portal a clear responsibility',
        paragraphs: [
          'The portal must present a coherent authenticated area while existing services retain different data models, permissions and release lifecycles. Rebuilding the shell cannot require every integrated service to be rewritten at the same time.',
          'I worked on the Angular shell as a composition layer for layout, routes, dashboard navigation and permission-aware presentation. I kept service-specific behavior in its own integration and derived navigation from entitlement data instead of maintaining separate menu lists.',
          'The shell has to accommodate existing routing and embedded services. It uses permissions to present relevant navigation, while each service backend remains responsible for authorization.',
        ],
      },
      {
        id: 'typed-domain-sections',
        label: 'Typed sections',
        title: 'Keep contribution domains strongly typed',
        paragraphs: [
          'Inside the contribution-statement service, different pension domains need distinct data types and filters. One large component with a branch for every domain would couple unrelated rendering and validation rules.',
          'For the contribution-statement service, I used a generic section-component pattern to share filtering and rendering mechanics. I kept domain-specific TypeScript types in the concrete sections and connected them through typed section keys, avoiding one large component full of domain checks.',
          'Dynamic component registries complicate generic typing. The approach keeps precise types inside each section and confines the weaker typing needed for dynamic composition to the registry.',
        ],
      },
      {
        id: 'responsive-routing',
        label: 'Responsive navigation',
        title: 'Use the same route for desktop tabs and mobile selection',
        paragraphs: [
          'Desktop tabs and a mobile selector can drift apart if each maintains its own selected section. Dense filtered data also makes implicit rendering and in-place state mutation harder to reason about.',
          'I used Angular child routes as the selection model for both desktop tabs and the mobile selector. I also used OnPush to make rendering boundaries explicit, with state updates propagated through new references and reactive values.',
          'The route table, section registry and available data have to agree. OnPush also requires state changes to reach the view through new references or reactive updates. Focus, browser history and scroll behavior need to remain consistent when users switch sections.',
        ],
      },
      {
        id: 'contribution-statement',
        label: 'Contribution records',
        title: 'Contribution records are a service within the portal',
        paragraphs: [
          'The contribution-statement service brings several pension contribution domains into one navigable experience. Users can move between an overview and domain-specific sections, with the available sections driven by service data.',
          'It belongs to the personal portal rather than forming a separate platform. Its typed section architecture and responsive route-backed navigation address the service’s specific data needs while the surrounding portal supplies shared access and layout.',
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
      'A platform where citizens find available grants, complete guided applications and submit supporting information, while staff handle the review process.',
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
    lead: 'Grant and benefit calls differ in who can apply, which questions are asked and what evidence is required. The platform supports those variations through configurable application journeys, with a citizen-facing submission experience and a separate administrative review workflow.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'From an available grant to an application',
        paragraphs: [
          'Citizens use the platform to work through the information required by a particular grant or benefit call. A journey can contain eligibility questions, attachments, conditional fields and several steps before the application is ready to submit.',
          'Staff work on the other side of that process, reviewing applications in an administrative assessment workflow. The two experiences share a process but serve different tasks: entering an application and evaluating it.',
        ],
      },
      {
        id: 'solution',
        label: 'Configured forms',
        title: 'Describe grant variations through configuration',
        paragraphs: [
          'Each grant can change eligibility questions, attachments, field rules and step order. A dedicated Angular implementation for every call would duplicate controls and couple administrative changes to frontend releases.',
          'I worked on the configuration-driven frontend, using Angular Formly to map backend field definitions to reusable controls and reactive forms to manage values and validation. I kept step orchestration separate from field rendering so the same engine could support different grant journeys.',
          'New field types still require frontend support. The schema needs a clear set of supported controls and rules, so a configuration change cannot silently produce an incomplete or incorrect form.',
        ],
      },
      {
        id: 'conditional-data',
        label: 'Conditional answers',
        title: 'Keep answers consistent when a branch changes',
        paragraphs: [
          'Changing an earlier answer can remove later questions or change their requirements. Visual visibility alone cannot establish whether previously entered values still belong in the submission.',
          'I treated conditional questions and cross-field dependencies as workflow behavior, not just visibility rules. My focus was keeping validation and the submitted answers consistent with the process as users changed earlier responses or moved between steps.',
          'Whether a hidden answer should be retained or cleared depends on the process. Backwards navigation, conditional requirements and backend errors all need to be handled against those same rules.',
        ],
      },
      {
        id: 'shared-controls',
        label: 'Shared controls',
        title: 'Share form controls across different workflows',
        paragraphs: [
          'A configurable platform can drift into hundreds of special field exceptions. It can also mistake the staff review workflow for the same interaction as a citizen entering an application.',
          'I reused design-system inputs, error presentation and step indicators, with deliberate extensions for domain-specific fields. I kept the citizen’s input journey distinct from the staff review interface because the two roles work with the same application in different ways.',
          'Domain-specific fields need deliberate extensions. Too many exceptions make the schema hard to understand; unrestricted executable rules make validation and accessibility harder to maintain.',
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
    summary:
      'A collaboration platform where remote experts see an operator’s camera feed, guide tasks and place visual annotations over the scene using smart glasses or mobile devices.',
    technologies: ['WebRTC', 'OpenVidu', 'Kurento', 'OpenCV', 'ARKit', 'ARCore', 'SIFT', 'Kotlin'],
    contexts: [
      'Field operators and remote technical experts',
      'Live video, visual guidance and smart-glasses integration',
    ],
    previewFlow: ['Selected image region', 'Feature correspondence', 'Reprojected annotation'],
    lead: 'The platform connects field operators with remote experts through live video. Experts can mark objects in the camera view to guide a task, while operators use a mobile device or smart glasses to keep working.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The product',
        title: 'Let an expert work through the operator’s point of view',
        paragraphs: [
          'The product combines remote video collaboration with visual-assistance tools. An operator uses a camera-equipped device, while a remote participant follows the live feed and uses the web interface to guide the activity.',
          'The engineering scope covered web and video workflows, Android integration, image processing and annotations. WebRTC/OpenVidu, Kurento and OpenCV formed part of the wider environment, including work on face obscuring and feature-based tracking.',
        ],
      },
      {
        id: 'solution',
        label: 'Annotation tracking',
        title: 'Track annotations across camera movement',
        paragraphs: [
          'An annotation drawn over a component stops identifying it when the camera moves. Keeping the mark at a fixed pixel position preserves its appearance while losing its meaning.',
          'I built the feature-search logic around the selected shape, using OpenCV and SIFT to extract points and match them across frames. With enough reliable correspondence, I could reproject the annotation into the new view rather than leave it at a fixed screen position.',
          'SIFT matching depends on visible texture. Blur, lighting changes and occlusion can reduce the number of useful matches, so tracking must account for uncertainty rather than keep displaying a misplaced mark.',
        ],
      },
      {
        id: 'search-region',
        label: 'Feature selection',
        title: 'Expand the search region for small targets',
        paragraphs: [
          'A narrow selection may contain very few distinctive feature points. Searching only inside it can fail even when the surrounding scene contains useful visual context.',
          'I expanded the search region when a small selection contained too few useful features. I kept that search area separate from the annotation itself: the user’s shape identifies the target, while the surrounding image provides context for tracking.',
          'More context can improve matching, but adds processing and unrelated features. The search area needs enough detail to track the target without letting a different surface dominate the matches.',
        ],
      },
      {
        id: 'media-pipeline',
        label: 'Video processing',
        title: 'Balance video processing with call responsiveness',
        paragraphs: [
          'Streaming, image processing and overlay updates share the latency budget of a real conversation. Face obscuring and annotation tracking add work to a product that also has to coordinate web participants and camera-equipped devices.',
          'I worked across WebRTC/OpenVidu video workflows, Kurento/OpenCV processing and Kotlin/Android integration, including face obscuring and annotations. The wider stack also included ARKit and ARCore. I kept camera, input and processing differences in platform-specific integrations.',
          'Image matching and native spatial tracking depend on different device capabilities. Extra processing also adds delay, so effects need to be weighed against call responsiveness and how the interface handles tracking loss.',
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
      'An authenticated workspace where professional intermediaries move between public-service operations through shared navigation and permission-aware views.',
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
          'The application surrounds its service views with shared headers, footers, breadcrumbs, side navigation and tabs. Those elements help users understand where they are and move between related operations.',
          'The Angular frontend uses standalone components for feature composition, Signals for navigation state and the Router for access checks and view data.',
        ],
      },
      {
        id: 'solution',
        label: 'Route responsibilities',
        title: 'Separate access checks, route data and HTTP policies',
        paragraphs: [
          'Authenticated workflows can scatter access checks, data loading and request policies across page components. A view then has to reconstruct its own prerequisites and may show incomplete or inconsistent navigation while loading.',
          'I organized the application around standalone Angular components and clear route responsibilities: guards for access decisions, resolvers for required view data and interceptors for shared HTTP behavior. I kept the shell responsible for layout and navigation rather than feature operations.',
          'Resolvers can delay navigation if they fetch too much. Guards cannot replace server authorization, and interceptors become difficult to follow if they accumulate feature-specific business rules.',
        ],
      },
      {
        id: 'reactive-navigation',
        label: 'Reactive navigation',
        title: 'Derive breadcrumbs and tabs from shared state',
        paragraphs: [
          'Breadcrumbs, side navigation and tabs can each maintain a separate idea of the current page. Updating them independently makes stale selections and inconsistent labels more likely after route or permission changes.',
          'I used Signals for synchronous navigation state and derived breadcrumbs, side navigation and tabs from route and application data. I retained RxJS for asynchronous workflows instead of asking Signals to handle every kind of state.',
          'Signals suit synchronous UI relationships; RxJS remains useful for request cancellation and asynchronous coordination. Keeping feature data outside the shared navigation state prevents the shell from taking on unrelated responsibilities.',
        ],
      },
      {
        id: 'route-interaction',
        label: 'Keyboard interaction',
        title: 'Keep navigation usable from the keyboard',
        paragraphs: [
          'A correctly selected tab is insufficient if focus, semantics or browser history do not make the current destination understandable. Reimplementing navigation behavior in each feature repeats those integration risks.',
          'I worked on reusable breadcrumbs, sidebars and tabs, keeping their selected state tied to routing. This gave features a consistent navigation model while leaving their labels, destinations and access requirements explicit.',
          'Route changes still need to handle loading and focus deliberately. A reusable tab component helps with consistent interaction, but each feature must supply the correct labels, destinations and selected state.',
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
      'An enterprise management portal for the organizations, teams, users, devices and licenses behind a remote-assistance service.',
    technologies: ['Web applications', 'TypeScript', 'API integration', 'Device management'],
    contexts: [
      'Administrators of connected-device services',
      'Organizations, groups, users, permissions, devices and licenses',
    ],
    previewFlow: ['Organization scope', 'People and permissions', 'Devices and licenses'],
    lead: 'The administration portal manages the organizations, users, groups, devices and licenses behind a remote-assistance service. Its screens need to show who can use each device and which operations are available within an organization.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'Manage the operational side of connected devices',
        paragraphs: [
          'The portal supports administration of organizations, groups, users, permissions, devices and licenses. These are related parts of the same service: access and device use depend on who belongs to which organization and how the service is configured.',
          'Administrators work across related records: assigning a device, managing a user or updating a license. Shared editing patterns keep those tasks familiar while preserving their different permissions and validation rules.',
        ],
      },
      {
        id: 'solution',
        label: 'Domain operations',
        title: 'Share editing patterns, keep domain rules visible',
        paragraphs: [
          'Organizations, users, devices and licenses all need lists and editing interfaces, but assigning a device is not equivalent to changing a display name. A universal CRUD abstraction can hide the validation and consequences that make these operations different.',
          'I reused tables, filters, dialogs and list/detail patterns while keeping operation-specific validation and API handling in the features. I avoided a universal CRUD editor because device assignments and license changes needed their own rules to remain visible.',
          'This leaves more code in individual features than a universal editor would. It also makes device assignments and license changes easier to review because their validation and consequences stay close to the operation.',
        ],
      },
      {
        id: 'organization-context',
        label: 'Organization scope',
        title: 'Keep queries and actions scoped to an organization',
        paragraphs: [
          'People, groups, devices and licenses form a connected hierarchy. A selected entity cannot be understood independently of the organization and permissions under which it is being managed.',
          'I treated organization scope as part of the workflow, keeping relationships visible in navigation, lists and available actions. A device or user operation needed to retain that context rather than depend on a label above an otherwise generic form.',
          'Organizational hierarchy complicates navigation and access rules. The frontend presents the available operations, while the API must check the organization and permissions for each request.',
        ],
      },
      {
        id: 'operational-errors',
        label: 'Failed updates',
        title: 'Make failed updates understandable',
        paragraphs: [
          'Administration screens sit over APIs and device state that can disagree with a user’s expectations. An ambiguous failure can leave an administrator unsure whether an assignment or license update took effect.',
          'I paid attention to validation, empty states and failed-update feedback alongside the main editing flow. Working across frontend and backend concerns helped me distinguish a rejected domain operation from a failed request in the feedback shown to administrators.',
          'The response needs to tell the administrator whether an update succeeded and what to do next. Device and API failures should remain visible even when the surrounding form is shared with other management screens.',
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
      'A platform for authoring operational procedures as connected steps and making those workflows available to operators on Android devices.',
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
          'The web editor represents procedures as connected steps. A workflow can branch or repeat where the operational task requires it rather than being restricted to a fixed checklist.',
          'The connected Android environment uses Realm local storage and introduces synchronization considerations. A procedure saved in the editor must retain its steps and transitions when loaded on a device.',
        ],
      },
      {
        id: 'solution',
        label: 'Graph model',
        title: 'Make the stored graph the execution model',
        paragraphs: [
          'A canvas can display convincing arrows even when the stored procedure contains missing targets or disconnected paths. If the editor and executor interpret different representations, a visually valid workflow may not run as its author expects.',
          'I developed the workflow-building and traversal logic around a graph of steps and transitions. I treated the editor as a view of that model so the procedure retained its meaning when passed to the Android execution environment.',
          'Branches and loops make the editor more useful, but also make validation harder. Identifiers, transition targets and entry and exit behavior must remain consistent in both the editor and the executor.',
        ],
      },
      {
        id: 'cycles',
        label: 'Loops',
        title: 'Support intentional loops',
        paragraphs: [
          'Some procedures legitimately repeat until a condition changes. Rejecting every cycle would remove that capability, while following every edge without explicit semantics can trap traversal or the operator in endless repetition.',
          'I treated cycles as a domain requirement rather than rejecting them automatically. The traversal work had to account for intentional repetition while keeping the meaning of transitions and exits explicit.',
          'Loops require clear exit conditions. Self-loops, two-node cycles and disconnected branches are useful cases for checking traversal because they expose errors that a long, linear example can miss.',
        ],
      },
      {
        id: 'device-storage',
        label: 'Device storage',
        title: 'Carry workflows into Android execution',
        paragraphs: [
          'Android execution introduces local storage and imperfect connectivity. A procedure can be authored on the web and later consumed from device-held data, so the diagram alone cannot define the execution contract.',
          'I considered the Android/Kotlin execution environment and Realm storage while developing the web workflow model. The steps and transitions needed to remain understandable after storage and transfer, not only while displayed in the editor.',
          'Local storage introduces version and synchronization concerns. A partially updated definition must not leave steps pointing to missing or incompatible transitions.',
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
      'A shared restaurant product with an administration interface for menus, accounts, payments and reporting, configurable for different businesses.',
    technologies: ['Angular', 'TypeScript', 'Node.js', 'Authentication', 'Payments', 'Exports'],
    contexts: [
      'Restaurant businesses and their administrative staff',
      'Menu management, account access, payments and reporting',
    ],
    previewFlow: ['Shared product core', 'Restaurant configuration', 'Operational workflows'],
    lead: 'The platform combines menu management, account access, payments and reporting for restaurant businesses. An Angular administration interface and Node.js backend share common workflows, with configuration for supported restaurant-specific requirements.',
    scopeNote: '',
    sections: [
      {
        id: 'product',
        label: 'The platform',
        title: 'Support the recurring work of restaurant administration',
        paragraphs: [
          'The product provides an administration environment for managing menus, reviewing operational information, handling authenticated access and working with payment and reporting features.',
          'As a white-label platform, it serves different businesses through a shared product structure. Restaurant-specific settings sit alongside common workflows rather than requiring a wholly separate application for each customer.',
        ],
      },
      {
        id: 'solution',
        label: 'Configuration',
        title: 'Configure restaurant differences within one product',
        paragraphs: [
          'Different businesses need their own settings, but a separate code branch per restaurant would make common improvements expensive. Unbounded one-off settings can recreate the same maintenance problem inside a single codebase.',
          'I worked across the Angular administration interface and Node.js APIs for menus, accounts, payments and reporting. I kept common workflows in the shared product and used configuration for supported restaurant differences rather than introducing a code fork for each business.',
          'Every option adds combinations to maintain. Shared configuration works best for recurring differences; a one-off workflow can be more expensive to support than its initial implementation suggests.',
        ],
      },
      {
        id: 'server-boundaries',
        label: 'Server validation',
        title: 'Keep payment and account decisions on the server',
        paragraphs: [
          'Payment and account actions can look like ordinary form submissions. Frontend validation and hidden controls cannot establish whether the caller is allowed to perform the operation or access the underlying data.',
          'I kept authentication, payment authorization and data ownership on the backend, with Angular responsible for interaction and visible workflow state. Working across both sides helped me keep the screen behavior aligned with the operation the API actually performed.',
          'The UI still needs clear validation and error messages. It must distinguish an accepted request from a completed external operation, particularly when payment or account services respond asynchronously.',
        ],
      },
      {
        id: 'integration-failures',
        label: 'External integrations',
        title: 'Handle failures according to the operation',
        paragraphs: [
          'Login, payment gateways and exports depend on systems and formats beyond the immediate screen. Treating every failure as the same generic error makes it difficult to understand whether an operation can be retried or requires correction.',
          'I built reuse around recurring forms, tables and workflows as those patterns emerged. I kept integration-specific behavior in the relevant operation rather than forcing login, payment and export failures through one generic recovery flow.',
          'A failed read and an uncertain payment result need different recovery paths. Retrying can be appropriate for one and unsafe for the other, so shared request handling must preserve the meaning of each operation.',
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
