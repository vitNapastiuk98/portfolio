# MyINPS Area Riservata — Rebuilding a Portal Without Flattening Its Services

**Context:** Minsait / Indra · INPS, Italy's national social security institution  
**My role:** Frontend engineering in a rebuild from scratch  
**Stack:** Angular, TypeScript, reactive state, routing, Sirio components, Web Components, existing service integrations

## Why this was a difficult rebuild

An authenticated public-service portal is not a single application in the conventional sense. It is an entry point to many services, each with its own permissions, data shape and lifecycle. MyINPS included more than twenty services, and the reserved-area *Cruscotto* had to present different content and operations depending on user entitlements.

The work was a **rebuild from scratch**, not a cosmetic redesign. That changes the engineering question: how do you modernize the entry point without forcing every existing service to be rewritten at the same time?

## My approach

I thought about the reserved area as a **composition and navigation layer**. Its job is to help users find the right tools, provide consistent shell behavior and make access decisions understandable. It should not absorb the business rules of each downstream service.

This led to a separation between shared concerns — authenticated layout, dashboard, route boundaries, navigation, permissions, design-system elements — and the concerns owned by individual service applications. The portal had to coexist with Web Components, embedded experiences, shared libraries and service-specific screens.

I paid particular attention to the data model behind the dashboard: the user's available areas, tool groupings and individual services. A permission-aware menu must derive from reliable entitlement data; manually maintaining multiple almost-identical lists is brittle.

## The main tradeoffs

### Portal shell versus monolithic application

A cohesive shell delivers consistency across the reserved area. But if every service's behavior is pushed into that shell, it becomes the bottleneck for releases and maintenance.

**Tradeoff:** centralized navigation, accessibility and visual language versus keeping feature ownership near the teams and services that actually understand it.

### Compatibility versus a clean-slate implementation

Rebuilding from scratch creates opportunities to improve Angular architecture. It does not remove compatibility obligations with existing APIs, shared components, analytics, legacy embeddings and routing conventions.

**Tradeoff:** introducing modern patterns incrementally versus spending time on a theoretically perfect rewrite that cannot integrate with the wider ecosystem.

### Permission-aware presentation versus actual authorization

The dashboard should show only relevant actions, improving clarity and usability. But rendering logic is not a security boundary: the backend must enforce permission checks independently.

**Tradeoff:** a responsive, personalized experience versus the need to keep authorization semantics consistent across routing, visible navigation and service APIs.

### Shared design system versus local customization

Reusing Sirio components makes a public-service portal recognizable and accessible. However, each embedded service can have its own legacy constraints.

**Tradeoff:** consistency at the portal level versus avoiding invasive changes to mature services simply to achieve visual uniformity.

## Engineering details that mattered

I approached navigation as a product feature rather than merely a routing configuration. A user should be able to understand where they are, what tools are accessible, and how to get back to a dashboard after traversing a complex service. Responsive layouts and consistent headers, tabs, breadcrumbs and side navigation are essential to this.

The rebuild also demanded careful handling of integration boundaries: an embedded view, a Web Component and a native Angular route have different lifecycle and communication behaviors. The shell has to own what is genuinely shared while keeping those implementation differences from leaking into users' mental models.

## Lesson

Rebuilding a large portal is primarily an exercise in **setting boundaries**. Good architecture leaves room for individual services to evolve and treats the portal as a stable point of access, not as a second copy of every service's business logic.

> **Portfolio angle:** I contributed to a ground-up Angular rebuild of MyINPS's authenticated area, focusing on permission-aware navigation, reusable portal patterns and integration across a multi-service public-sector ecosystem.

## Details to verify

- The exact shell/service contracts, routing strategy and build ownership used.
- Which dashboard and permission mechanisms I implemented personally.
- Any rollout or migration details that can be disclosed.
