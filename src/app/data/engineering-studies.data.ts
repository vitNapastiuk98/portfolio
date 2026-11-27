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
