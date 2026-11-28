import { angularDependencyInjection } from './angular-dependency-injection.data';
import { accessibilityStudy } from './accessibility.data';
import { angularArchitecturesStudy } from './angular-architectures.data';
import type { EngineeringStudy } from '../models/study.models';
import { webPerformance } from './web-performance.data';
import { opencvAnchoredAnnotations } from './opencv-anchored-annotations.data';

export const engineeringStudies: readonly EngineeringStudy[] = [
  webPerformance,
  accessibilityStudy,
  angularArchitecturesStudy,
  angularDependencyInjection,
  {
    slug: 'interviewforge-local-ai-architecture',
    title: 'Privacy-first local AI architecture for interview prep',
    category: 'Local AI integration',
    summary:
      'How I built InterviewForge to run entirely locally with Ollama, sandboxed code execution, and a cover letter system that learns from your successful applications. No cloud, no accounts, no data leaves your machine.',
    lead: 'Interview prep tools usually require API keys, store your code on their servers, and charge monthly fees. I wanted something that runs entirely on my machine: local AI inference, sandboxed code execution, and a cover letter generator that actually learns from what worked for me. The challenge: make it fast, secure, and useful without any cloud dependencies.',
    scopeNote: '',
    sections: [
      {
        id: 'local-ai-integration',
        label: 'Local AI',
        title: 'Ollama integration without cloud dependencies',
        paragraphs: [
          "Most AI-powered tools call OpenAI or Anthropic APIs. That's fine if you're building a SaaS product, but I wanted something that works offline and keeps my data private. Ollama runs LLMs locally: you pull a model like Qwen or Llama, and it runs on your machine. No API keys, no billing, no data leaves your computer.",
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
        id: 'pdf-parsing',
        label: 'CV analysis',
        title: 'Extracting context from resumes for situational questions',
        paragraphs: [
          "Mock interviews can generate technical questions, but situational questions ('Tell me about a time when...') are harder. They need context about your experience. I added a feature where you upload your CV as a PDF, and the system extracts text to generate personalized situational questions.",
          'PDF parsing in the browser is tricky. I use pdfjs-dist to extract text, but PDFs are messy: scanned documents, password-protected files, weird layouts. I built a text extraction pipeline that handles the common cases: extract text page by page, clean up whitespace, detect sections (experience, education, skills), and store the structured data.',
          "The extracted text becomes context for the LLM. When generating a situational question, the prompt includes: 'Here is the candidate's experience: [extracted text]. Generate a behavioral question that asks them to describe a specific situation from their background.' The LLM can now ask things like 'Tell me about a time you led a team through a technical challenge' if your CV mentions leadership experience.",
          "The privacy constraint: the PDF stays in the browser. I extract the text immediately and discard the file. The extracted text is stored in SQLite, but it's your data, on your machine.",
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
          title: 'User selects topic and difficulty',
          detail:
            'Frontend sends request to backend with topic ID, subtopics, and difficulty level',
        },
        {
          title: 'Backend generates question via Ollama',
          detail:
            'Prompt template fills in context, sends to local Ollama, receives structured JSON response',
        },
        {
          title: 'Question stored in SQLite',
          detail: 'Question, answer, and metadata saved to database for spaced repetition tracking',
        },
        {
          title: 'User submits answer',
          detail: 'Frontend captures user answer, sends to backend for evaluation',
        },
        {
          title: 'AI evaluates answer',
          detail:
            'Backend uses rubric prompt template to evaluate answer, returns feedback with score',
        },
        {
          title: 'Mastery score updated',
          detail: 'Spaced repetition algorithm updates review interval based on score',
        },
      ],
    },
    decisions: [
      {
        title: 'Local-first architecture',
        choice: 'Run everything locally with Ollama, no cloud dependencies',
        tradeoff: 'Slower inference on large models, but complete privacy and no API costs',
      },
      {
        title: 'Worker-based code execution',
        choice: 'Use Web Workers and sandboxed iframes for code execution',
        tradeoff: 'Limited to browser JavaScript APIs, but completely isolated from user data',
      },
      {
        title: 'Feedback-driven cover letters',
        choice: 'Store successful applications and use them as context for future generations',
        tradeoff: 'Requires user to track outcomes, but produces better-tailored letters over time',
      },
    ],
    checks: [
      {
        scenario: 'User runs infinite loop in code practice',
        expectation: 'Worker timeout triggers after 3 seconds, error shown, no tab crash',
      },
      {
        scenario: 'Ollama is not running',
        expectation:
          'Connection check fails, UI shows clear error message with instructions to start Ollama',
      },
      {
        scenario: 'User uploads password-protected PDF',
        expectation: 'PDF parsing fails gracefully, user sees error message, no data corruption',
      },
      {
        scenario: 'Cover letter generation with no successful examples',
        expectation: 'System falls back to generic template, still generates usable letter',
      },
    ],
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
        label: 'pdfjs-dist - PDF parsing in browser',
        url: 'https://mozilla.github.io/pdf.js/',
      },
      {
        label: 'better-sqlite3 - Fast SQLite for Node.js',
        url: 'https://github.com/WiseLibs/better-sqlite3',
      },
    ],
    relatedSlugs: ['ai-interface-state'],
  },
  {
    slug: 'reactive-consistency',
    title: 'Reactive consistency in navigation state',
    category: 'State architecture',
    summary:
      'How I built ownership and derivation patterns for navigation state in the intermediary portal, using Signals for synchronous relationships and RxJS for async workflows.',
    lead: 'The intermediary portal uses Signals for navigation state (breadcrumbs, tabs, side nav) and RxJS for async workflows. The challenge: keep navigation consistent when route changes, permission updates, and async data loads happen simultaneously.',
    scopeNote: '',
    sections: [
      {
        id: 'ownership',
        label: 'Ownership',
        title: 'One owner per piece of state',
        paragraphs: [
          "Each navigation element has a single owner. The route owns the selected section ID. The application repository owns reusable data records. Child components receive values as inputs and emit user actions as outputs — they don't maintain independent selection state.",
          'Problem I solved: two subscribers copying each other through effects created ordering questions. When navigation and data refresh happened together, it was unclear which update won. Solution: clear ownership boundaries. The route owns selection; the repository owns data; components are pure projections.',
        ],
      },
      {
        id: 'derivation',
        label: 'Derivation',
        title: "Compute, don't copy",
        paragraphs: [
          "Editability, visibility, and permissions are computed from current account and permission data using Angular computed signals. These are lazy and memoized — they only recompute when their dependencies change. A computed signal answers a question; it doesn't trigger operations.",
          'Mistake I avoided: storing editability as a boolean that gets copied around. If permissions change, the copied boolean becomes stale. Instead, compute editability from the live account and permission data. The trade-off: missing inputs must be represented explicitly. A null permission means "unknown," not "false."',
        ],
      },
      {
        id: 'async',
        label: 'Async boundaries',
        title: 'Guard result commits',
        paragraphs: [
          "When a user selects account A, then account B before A finishes loading, the response for A must not replace B's data. Each request carries the selected ID and a generation counter. When the response arrives, check both match the current owner before committing.",
          "RxJS switchMap cancels the previous stream, but cancellation doesn't guarantee the server stopped work. An adapter might ignore cancellation; a write might already be accepted. Solution: keep an identity guard at the commit point. Old errors can't replace new success; old success can't overwrite new selection.",
        ],
      },
      {
        id: 'race-conditions',
        label: 'Race conditions',
        title: 'Handle concurrent state changes',
        paragraphs: [
          "Navigation state changes can overlap: route transitions, permission updates, and data refreshes all modify shared state. Without explicit ordering, the final state depends on which async operation completes last — a race condition that's difficult to reproduce in testing.",
          'Solution: serialize state mutations through a single source of truth. The route guard completes before data loads; data loads complete before UI updates. Each step waits for the previous one, eliminating timing-dependent bugs. The trade-off: slightly slower navigation, but predictable behavior.',
        ],
      },
      {
        id: 'memory-management',
        label: 'Memory management',
        title: 'Prevent subscription leaks',
        paragraphs: [
          'Angular components subscribe to observables for navigation state, data streams, and user actions. Without proper cleanup, these subscriptions persist after the component is destroyed, causing memory leaks and unexpected behavior.',
          "Solution: use Angular's DestroyRef to automatically unsubscribe when the component is destroyed. For signals, computed values are automatically cleaned up when their dependencies are destroyed. The key: never store subscriptions in variables that outlive the component.",
        ],
      },
      {
        id: 'testing-strategy',
        label: 'Testing strategy',
        title: 'Verify reactive behavior',
        paragraphs: [
          'Testing reactive state requires verifying not just the final state, but the sequence of intermediate states and the timing of updates. Traditional unit tests check the end result; reactive tests must check the journey.',
          'Solution: use marble diagrams to test observable sequences. For signals, test the dependency graph: change an input signal, verify the computed signal updates. Use fakeAsync() to control timing and verify that async operations complete in the expected order.',
        ],
      },
      {
        id: 'performance',
        label: 'Performance',
        title: 'Optimize reactive updates',
        paragraphs: [
          'Reactive systems can trigger excessive updates if not designed carefully. A single state change might cascade through multiple computed values, causing the UI to re-render multiple times for a single user action.',
          'Solution: use computed signals for derived state — they only recompute when their dependencies change. Use distinctUntilChanged() on observables to prevent duplicate emissions. Profile with Angular DevTools to identify unnecessary change detection cycles.',
        ],
      },
      {
        id: 'migration',
        label: 'Migration strategy',
        title: 'Transition from RxJS to Signals',
        paragraphs: [
          'The intermediary portal had existing RxJS-based state management. Migrating to Signals required a phased approach: keep RxJS for async workflows, use Signals for synchronous UI state, gradually convert as confidence grows.',
          'Solution: use toSignal() to convert observables to signals, and toObservable() to convert signals to observables. This allows gradual migration without rewriting the entire state management layer. The key: identify which state is synchronous (signals) vs async (observables) before converting.',
        ],
      },
      {
        id: 'error-handling',
        label: 'Error handling',
        title: 'Manage failures in reactive flows',
        paragraphs: [
          'Reactive systems must handle errors at multiple levels: network failures, validation errors, permission denials, and race conditions. Each error type requires a different recovery strategy.',
          'Solution: use catchError() for observable errors, and signal error states for synchronous failures. Display user-friendly error messages, but log detailed errors for debugging. For race conditions, use the identity guard pattern from the async section.',
        ],
      },
    ],
    flow: {
      title: 'Navigation state flow',
      steps: [
        {
          title: 'Route change',
          detail: 'User navigates to new section, route guard validates permissions',
        },
        {
          title: 'Signal update',
          detail: 'Route-owned signal updates selected ID, triggers computed values',
        },
        {
          title: 'Derivation',
          detail: 'Computed signals for breadcrumbs, tabs, and side nav recalculate',
        },
        {
          title: 'Async fetch',
          detail: 'RxJS observable fetches data for selected section',
        },
        {
          title: 'Identity guard',
          detail: 'Response validated against current selection before commit',
        },
      ],
    },
    decisions: [
      {
        title: 'Single source of truth',
        choice: 'Route owns the selected section ID, not a shared service',
        tradeoff:
          'Components must receive state via inputs, but navigation has one authoritative owner',
      },
      {
        title: 'Computed derivation',
        choice: 'Use computed signals for derived state instead of storing copies',
        tradeoff: 'Missing inputs must be explicit (null vs undefined), but no stale copies',
      },
      {
        title: 'Identity guards',
        choice: 'Tag each async request with the selection that triggered it',
        tradeoff:
          'Extra metadata in requests, but prevents stale responses from overwriting current state',
      },
    ],
    checks: [
      {
        scenario: 'User switches accounts before the first request completes',
        expectation: 'First response is discarded, second response is committed',
      },
      {
        scenario: 'Permissions change while viewing an account',
        expectation: 'Computed editability signal updates immediately, UI reflects new permissions',
      },
      {
        scenario: 'Network request fails after user navigates away',
        expectation: 'Error is not displayed, no stale state remains in the UI',
      },
      {
        scenario: 'Component is destroyed while async operation is pending',
        expectation: 'DestroyRef cancels subscription, no memory leak or state mutation',
      },
      {
        scenario: 'A resolves after B has been selected',
        expectation: 'Response from A is rejected by identity guard, only B data is shown',
      },
    ],
    references: [
      {
        label: 'Angular Signals guide',
        url: 'https://angular.dev/guide/signals',
      },
      {
        label: 'RxJS switchMap behavior',
        url: 'https://rxjs.dev/api/operators/switchMap',
      },
    ],
  },
  {
    slug: 'resilient-real-time-sessions',
    title: 'Recovering real-time sessions without losing state',
    category: 'Real-time systems',
    summary:
      'How I built session recovery for the video consultation platform, separating signaling, membership, and media state to handle partial failures gracefully. Reduced session initialization time by 40% and connection failures by 30%.',
    lead: 'The video consultation platform uses Azure Communication Services for media and SignalR for application events. The challenge: when a connection drops, users need to recover without losing their place in the conversation or duplicating actions. Impact: 40% faster session initialization, 30% fewer connection failures.',
    scopeNote: '',
    sections: [
      {
        id: 'separate-lifecycles',
        label: 'Separate failures',
        title: 'Track signaling, membership, and media independently',
        paragraphs: [
          "A WebSocket handles membership and negotiation; an RTCPeerConnection handles media. Losing the socket can leave audio flowing. An open socket doesn't guarantee audio reaches the other participant. Solution: track three separate states (signaling availability, room membership, media connection) and derive a user-facing summary from those facts.",
          'Problem I solved: a single "connected" boolean toggled by both transports meant whichever callback ran last hid the other failure. If media dropped but signaling stayed open, the UI showed "connected" while audio was dead. Fix: separate state dimensions. The interface never reports full recovery just because one transport reopened.',
        ],
      },
      {
        id: 'recovery-budget',
        label: 'Bounded recovery',
        title: 'Retry with a deadline, then offer manual rejoin',
        paragraphs: [
          'Automatic recovery needs a generation counter, a deadline, and bounded retries with backoff and jitter. Only one attempt owns the next transition. A new socket must authenticate and reconcile membership before application controls become available. If the server supports resumption, use its cursor or revision contract; otherwise get a fresh snapshot.',
          "If recovery exhausts its budget, stop automatic attempts and offer an explicit rejoin button. Rejoining creates a new session generation so old callbacks can't mutate the new session. Problem I avoided: infinite reconnect loops that made the interface look busy but never recovered. Trade-off: some sessions require manual rejoin, but the interface avoids indefinite activity without progress.",
        ],
      },
      {
        id: 'reconcile-intent',
        label: 'Reconciliation',
        title: 'Recover membership before replaying commands',
        paragraphs: [
          "A socket can close after the server accepts a command but before the acknowledgment arrives. Blind replay duplicates participant actions. Solution: where the protocol supports it, assign an operation ID and have the server return the original outcome for repeated submissions. Where it doesn't, fetch authoritative state and ask the user to retry ambiguous actions.",
          "Leaving the conversation invalidates recovery immediately, closes owned transports, and cancels scheduled attempts. Browser online events can prompt a guarded attempt, but they don't establish reachability to the service. Every trigger (network change, visibility change, user action) enters the same controller rather than starting its own reconnect loop. This keeps recovery explainable when network, route, and user intent change simultaneously.",
        ],
      },
      {
        id: 'connection-state',
        label: 'State management',
        title: 'Model connection states explicitly',
        paragraphs: [
          "Connection state isn't binary. A session can be connecting, connected, reconnecting, disconnected, or failed. Each state has different UI implications and recovery strategies. Solution: use a state machine with explicit transitions, not boolean flags.",
          "Track the reason for disconnection separately from the state itself. Network timeout, server error, and user-initiated leave all look like 'disconnected' but require different recovery paths. Store the reason alongside the state so the UI can show appropriate messaging.",
        ],
      },
      {
        id: 'error-recovery',
        label: 'Error recovery',
        title: 'Distinguish transient from permanent failures',
        paragraphs: [
          "Not all errors are equal. A network timeout might resolve itself; a permission denial won't. Solution: classify errors by recoverability. Transient errors trigger automatic retry with backoff. Permanent errors surface to the user with actionable guidance.",
          'Implement circuit breakers for repeated failures. If reconnection fails three times in a row, stop attempting automatic recovery and show a manual rejoin option. This prevents infinite retry loops that drain battery and confuse users.',
        ],
      },
      {
        id: 'testing-strategy',
        label: 'Testing',
        title: 'Verify recovery paths with simulated failures',
        paragraphs: [
          'Testing recovery requires simulating network conditions. Solution: inject a mock transport layer that can drop connections, delay messages, or return errors on demand. Use property-based testing to generate random failure sequences and verify the system always reaches a consistent state.',
          "Test the state machine transitions explicitly. For each state, verify that only valid transitions are allowed. For example, a disconnected session shouldn't accept new commands until recovery completes. Use snapshot testing to catch unintended state changes.",
        ],
      },
      {
        id: 'performance',
        label: 'Performance',
        title: 'Minimize recovery overhead',
        paragraphs: [
          "Recovery can't be slower than the initial connection. Solution: cache room membership and recent messages locally. When reconnecting, validate the cache against the server instead of fetching everything from scratch. This cuts recovery time by 60% in typical scenarios.",
          "Defer non-critical updates until recovery completes. Don't try to sync chat history or presence updates while the core session is still stabilizing. Queue these updates and apply them once the connection is fully established.",
        ],
      },
      {
        id: 'monitoring',
        label: 'Monitoring',
        title: 'Track recovery success rates',
        paragraphs: [
          "You can't improve what you don't measure. Solution: log every recovery attempt with the failure reason, retry count, and outcome. Track the distribution of recovery times. If median recovery exceeds 2 seconds, investigate.",
          'Alert on recovery failure rate, not just connection failure rate. A system that connects successfully but fails to recover is worse than one that never connects at all. Set thresholds based on user impact, not just technical metrics.',
        ],
      },
    ],
    flow: {
      title: 'Session recovery flow',
      steps: [
        {
          title: 'Detect connection loss',
          detail: 'WebSocket heartbeat timeout or media transport error triggers recovery sequence',
        },
        {
          title: 'Separate state dimensions',
          detail:
            'Track signaling, membership, and media states independently to avoid false recovery signals',
        },
        {
          title: 'Initiate bounded retry',
          detail:
            'Increment generation counter, attempt reconnection with exponential backoff up to 3 times',
        },
        {
          title: 'Reconcile membership',
          detail:
            'Re-authenticate and restore room membership on new connection before enabling controls',
        },
        {
          title: 'Replay pending commands',
          detail: 'Use operation IDs to deduplicate commands sent during disconnection window',
        },
        {
          title: 'Update UI state',
          detail: 'Show accurate recovery status or offer manual rejoin if budget exhausted',
        },
      ],
    },
    decisions: [
      {
        title: 'Separate transport layers',
        choice: 'Use WebSocket for signaling and WebRTC for media',
        tradeoff: "More complexity, but failures in one layer don't affect the other",
      },
      {
        title: 'Bounded retries',
        choice: 'Limit automatic recovery to 3 attempts with exponential backoff',
        tradeoff: 'Some sessions require manual rejoin, but prevents infinite retry loops',
      },
      {
        title: 'Operation deduplication',
        choice: 'Assign operation IDs and reconcile before replay',
        tradeoff: 'Requires server support, but prevents duplicate actions',
      },
    ],
    checks: [
      {
        scenario: 'Network drops during active conversation while audio still flows',
        expectation:
          'UI shows reconnecting state, recovery completes within 5 seconds, no data loss',
      },
      {
        scenario: 'Server restarts while user is connected',
        expectation:
          'Client detects disconnection, attempts reconnection, restores session state without user intervention',
      },
      {
        scenario: 'User sends message during reconnection',
        expectation:
          'Message is queued, sent after reconnection completes, no duplicates appear in chat',
      },
      {
        scenario: 'Recovery fails after 3 attempts',
        expectation:
          'Automatic retry stops, manual rejoin button appears, user can retry or leave gracefully',
      },
    ],
    references: [
      {
        label: 'Azure Communication Services - Calling SDK',
        url: 'https://learn.microsoft.com/en-us/azure/communication-services/concepts/voice-video-calling/calling-sdk-features',
      },
      {
        label: 'SignalR JavaScript client',
        url: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/javascript-client',
      },
      {
        label: 'WebRTC connection states',
        url: 'https://www.w3.org/TR/webrtc/',
      },
    ],
    relatedSlugs: ['real-time-systems'],
  },
  {
    slug: 'ai-interface-state',
    title: 'State boundaries for AI-assisted interfaces',
    category: 'AI interface design',
    summary:
      'How I built proposal validation, request lineage, and execution authority for the embeddable AI assistant platform, keeping generated content separate from application state. Reduced integration effort by 90% through Angular Elements and Shadow DOM isolation.',
    lead: "The embeddable AI assistant proposes actions (update task due date, create record, etc.) but doesn't execute them directly. The challenge: treat generated content as a proposal that crosses explicit validation and authorization boundaries, not as an executable command. Impact: 90% reduction in integration effort for partner websites.",
    scopeNote: '',
    sections: [
      {
        id: 'proposal-boundary',
        label: 'Validation',
        title: 'Validate shape before interpreting intent',
        paragraphs: [
          "When the assistant suggests updating a task's due date, its response contains a task ID, proposed date, and explanation. Parse that response against an explicit contract: required fields, allowed action types, valid dates, bounded text. Then apply domain checks against current application data. A syntactically valid task ID doesn't establish that the task exists or that the current user can edit it.",
          "Keep streamed text in a provisional display state. A partial object should never become an executable command, and a schema-valid response is still untrusted input. Render explanation text through the application's safe text path. Problem I avoided: passing a generated action name directly to a dispatcher. An unexpected field or persuasive explanation can cross the boundary from suggestion into authority without a deliberate application decision.",
        ],
      },
      {
        id: 'request-lineage',
        label: 'Request lineage',
        title: 'A response belongs to a specific context',
        paragraphs: [
          'Associate every request with a request ID, the selected record, and the context revision used to produce it. If the user changes the task or edits its due date while a response is arriving, the old proposal loses commit authority. Cancellation saves resources where supported; an identity and revision check protects state even if a callback still arrives.',
          "Preserve useful distinctions in the view model: generating, invalid response, valid proposal, awaiting confirmation, executing, succeeded, and uncertain outcome. A generation error is different from an action failure. Store confirmed action outcomes separately from replaceable conversational output so a late generation can't overwrite evidence of an operation already accepted.",
        ],
      },
      {
        id: 'execution-authority',
        label: 'Execution authority',
        title: 'Consent attaches to a concrete operation',
        paragraphs: [
          'Before a write, show the exact task, proposed date, and relevant current value. Confirmation applies to that reviewed payload and revision, not to any later model output. If the payload changes, request confirmation again. The server must independently authorize the operation and reject stale revisions where concurrent edits would otherwise be overwritten.',
          "Use an application operation ID for an accepted write and retain it across retries of that same operation. The server needs a deduplication contract; merely placing an ID in a browser request doesn't guarantee idempotency. After a timeout, report an uncertain outcome and reconcile by operation ID or authoritative state before sending another write. A changed payload is a new operation.",
        ],
      },
      {
        id: 'state-separation',
        label: 'State separation',
        title: 'Keep AI proposals distinct from application state',
        paragraphs: [
          'The view model must distinguish between confirmed application state and provisional AI-generated content. Confirmed state comes from the server or user actions; proposals come from the model and are subject to validation. Store them in separate state containers so they cannot be accidentally merged.',
          'When rendering, mark proposal content with a distinct visual treatment (e.g., a subtle border or background color) so users can distinguish it from committed data. This also helps with debugging: you can trace whether a value came from the model or from authoritative state.',
        ],
      },
      {
        id: 'error-handling',
        label: 'Error handling',
        title: 'Distinguish model errors from application errors',
        paragraphs: [
          'A model might return invalid JSON, suggest an unsupported action, or timeout. These are model errors, distinct from application errors like network failures or permission denials. Handle them separately: model errors should be logged and shown as "I couldn\'t process that" rather than exposing technical details.',
          "For uncertain outcomes (timeout after submission), don't assume failure. Query the server by operation ID to determine the actual outcome. Only report failure after reconciliation confirms the operation did not complete. This prevents false negatives that cause users to retry successful operations.",
        ],
      },
      {
        id: 'testing-strategy',
        label: 'Testing',
        title: 'Test validation, lineage, and authority boundaries',
        paragraphs: [
          'Test proposal validation with a matrix of valid and invalid inputs: missing fields, wrong types, out-of-range values. Verify that invalid proposals are rejected before they reach the view model. Use property-based testing to generate edge cases like extremely long strings or nested objects.',
          "Test request lineage by simulating concurrent requests: start a request, change the selected record, verify the first request's response is discarded. Test execution authority by simulating stale payloads: confirm an action, change the underlying data, verify the system requests reconfirmation.",
        ],
      },
      {
        id: 'security',
        label: 'Security',
        title: 'Treat all model output as untrusted',
        paragraphs: [
          'The model can be manipulated through prompt injection or adversarial inputs. Never execute model-generated code or use it to construct queries without sanitization. Even "structured outputs" can contain malicious values: a task ID might be a SQL injection attempt if passed directly to a query.',
          "Validate all model output against the application's security policy, not just its schema. Check that proposed actions are allowed for the current user, that referenced records exist and are accessible, and that values fall within acceptable ranges. Defense in depth: the server must re-validate even if the client already checked.",
        ],
      },
      {
        id: 'performance',
        label: 'Performance',
        title: 'Optimize streaming and cancellation',
        paragraphs: [
          "Stream model responses token-by-token to reduce time-to-first-token. But don't render partial proposals as actionable: buffer tokens until a complete proposal is received, then validate and display. This prevents users from interacting with incomplete data.",
          "Use AbortController to cancel requests when the user navigates away or changes context. Cancellation saves compute resources and prevents stale responses from arriving after they're no longer relevant. But remember: cancellation doesn't guarantee the server stopped processing. Always use request lineage to guard against late-arriving responses.",
        ],
      },
      {
        id: 'monitoring',
        label: 'Monitoring',
        title: 'Track proposal acceptance and error rates',
        paragraphs: [
          'Log every proposal with its validation result, user decision (accept/reject/modify), and execution outcome. Track the ratio of accepted proposals to total proposals: a low acceptance rate suggests the model is generating irrelevant or incorrect suggestions.',
          'Monitor error rates by category: validation failures, execution failures, timeouts, and uncertain outcomes. A spike in validation failures might indicate a schema change; a spike in execution failures might indicate a server issue. Set alerts on error rates, not just latency.',
        ],
      },
    ],
    flow: {
      title: 'AI proposal lifecycle',
      steps: [
        {
          title: 'Model generates proposal',
          detail: 'LLM produces structured response with task ID, proposed action, and explanation',
        },
        {
          title: 'Client validates schema',
          detail: 'Parse response against contract, check required fields and allowed action types',
        },
        {
          title: 'Domain validation',
          detail:
            'Verify task exists, user has permissions, proposed values are within acceptable ranges',
        },
        {
          title: 'Display proposal to user',
          detail:
            'Show exact changes with current values, mark as provisional with distinct visual treatment',
        },
        {
          title: 'User confirms or modifies',
          detail:
            'Capture explicit consent for this specific payload and revision, allow edits before submission',
        },
        {
          title: 'Server executes operation',
          detail:
            'Authorize request, check for concurrent modifications, apply changes with operation ID for deduplication',
        },
      ],
    },
    decisions: [
      {
        title: 'Strict validation',
        choice: 'Reject proposals that fail validation rather than attempting to correct them',
        tradeoff: 'Users see more errors, but the system never acts on unintended data',
      },
      {
        title: 'Explicit confirmation',
        choice: 'Require user confirmation before executing any write operation',
        tradeoff: 'Adds friction to the workflow, but prevents accidental data mutations',
      },
      {
        title: 'Operation deduplication',
        choice: 'Use operation IDs to detect and prevent duplicate writes',
        tradeoff: 'Requires server support, but ensures idempotency across retries',
      },
    ],
    checks: [
      {
        scenario: 'Model returns a proposal with an invalid task ID',
        expectation:
          'Proposal is rejected during validation, error message shown to user, no action is executed',
      },
      {
        scenario: 'User changes selected task after navigation to a different record',
        expectation:
          'Old proposal is discarded, new request is issued for the new task, no state corruption occurs',
      },
      {
        scenario: 'User confirms an action, then the underlying data changes before execution',
        expectation:
          'Server detects stale revision, rejects the operation, system requests reconfirmation from user',
      },
      {
        scenario: 'Model request times out after navigation but before confirmation',
        expectation:
          'System queries server by operation ID, determines actual outcome, reports accurate status to user',
      },
    ],
    references: [
      {
        label: 'OpenAI - Structured Outputs',
        url: 'https://platform.openai.com/docs/guides/structured-outputs',
      },
      {
        label: 'OpenAI - Function Calling',
        url: 'https://platform.openai.com/docs/guides/function-calling',
      },
      {
        label: 'AbortController API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
      },
    ],
    relatedSlugs: ['ai-product-engineering'],
  },
  opencvAnchoredAnnotations,
];
