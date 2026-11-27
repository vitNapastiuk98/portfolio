# Sportello Telematico Evoluto — One Frontend Across Internet and Intranet Backends

**Context:** Minsait / Indra · Work for INPS, Italy's national social security institution  
**My role:** Frontend architecture, implementation and technical guidance of a junior developer  
**Stack:** Angular 16, TypeScript, Angular dependency injection, abstract service contracts, Azure Communication Services (ACS), SignalR, Sirio design system, Azure Application Insights

## The actual architectural challenge

The project was a remote video-consultation service connecting citizens and public-service operators. Video, device handling, screen sharing and session recovery were visible parts of the product. But the **central frontend architecture challenge was that we had two distinct backends: one for Internet-facing access and one for Intranet access**.

I needed the application to work in both contexts without duplicating the Angular feature layer or spreading knowledge of the two backend implementations throughout the UI. If each component decided which service to call with an `if` statement, backend-specific branching would leak into business logic, become harder to test, and multiply as the product evolved.

I therefore approached the problem as one of **dependency boundaries**, not merely HTTP integration. The frontend's business features should depend on a stable service contract; the concrete infrastructure behind that contract should be replaceable according to the context in which the application runs.

## My approach: abstract services resolved through dependency injection

I designed a shared service abstraction for the application features that needed to communicate with the backend. Behind the abstraction, I implemented **separate Internet and Intranet service variants**, each responsible for communicating with its corresponding backend. I used **Angular dependency injection (DI)** to make the application resolve the appropriate concrete implementation for the current context.

As a result, the Angular components and the feature-level application logic could request the shared abstract service instead of importing or invoking an Internet-specific or Intranet-specific service directly. The environment-dependent behavior lived in the service implementations and their DI configuration, not in the components.

Conceptually, the relationship looked like this:

```text
                   Angular feature components
                              |
                     inject shared service
                              |
                    Abstract service contract
                              |
                  Angular DI selects implementation
                         /                 \
             Internet implementation   Intranet implementation
                       |                       |
                 Internet backend        Intranet backend
```

That is a conceptual representation of the **Dependency Inversion Principle** with backend-specific service adapters. It is not a reproduction of internal source code, and it does not imply that Angular dynamically imports service bundles. The exact mechanism used to determine the context belongs to the original application configuration.

### Why this mattered in day-to-day development

The important outcome was not the injection mechanism by itself. It was the separation it enforced. I could develop the shared UI and workflow behavior against a common application-facing contract while letting the Internet and Intranet implementations handle their own backend-specific details.

This also made the application easier to reason about with another developer contributing to it. We could discuss a feature in terms of *what the application needed to do* rather than repeatedly asking *which backend is this component talking to?* The abstraction gave the codebase a consistent place for environment-specific logic instead of allowing it to grow organically across screens.

## The architectural tradeoffs

### 1. Abstract contracts and DI versus conditionals scattered across components

The simplest short-term implementation would have been to inject both services into the UI and choose between them when each operation ran. That would reduce initial setup, but every feature would need to understand the Internet/Intranet distinction. Over time, conditional branches could propagate through components, state handling and tests.

**My choice:** shared abstract services, separate concrete implementations, and Angular DI as the selection boundary.

**Tradeoff:** more initial design work, additional service classes and provider configuration, in exchange for lower coupling and a cleaner feature layer.

### 2. Shared frontend versus two independent applications

Maintaining separate frontends for the two contexts could make each frontend's backend integration straightforward, but it would duplicate screens, workflows, accessibility work and much of the real-time UI behavior. Keeping the application shared placed greater importance on defining where the two implementations were allowed to differ.

**Tradeoff:** a single coherent frontend with less repeated feature work, but more discipline needed around common contracts and context-specific dependencies.

### 3. Contract stability versus backend-specific flexibility

An abstraction is useful only if it reflects what the frontend actually needs, rather than copying one backend's API shape and forcing the other backend to imitate it. The two concrete services have to preserve consistent expectations at the point where the shared feature layer consumes them, even if their integration details differ.

**Tradeoff:** shared semantics and simpler callers versus ongoing maintenance of two adapters when backend behavior changes. I had to keep the boundary meaningful rather than make a generic service abstraction so broad that it hid important differences or so narrow that everything required special cases.

### 4. Environment-specific service resolution versus deployment complexity

Selecting implementations through DI moves backend knowledge out of components, but it doesn't remove the need for correct environment configuration. The application must be wired to the intended backend in each context, and both configurations need to be validated.

**Tradeoff:** cleaner runtime feature code versus a more explicit configuration and integration-testing responsibility. An incorrectly configured provider can affect a whole workflow, not just an isolated component.

## Building the real-time consultation experience on top of that foundation

With the backend boundary isolated, I treated the consultation itself as a **stateful business workflow with real-time capabilities**, not just a video widget. A citizen's appointment can involve document exchange, operator-controlled actions, notifications, device changes and interrupted connections. Those transitions need clear ownership and recovery behavior.

I integrated **Azure Communication Services** for the audio/video communication experience and **SignalR** for application-level events and notifications. I kept media responsibilities and business events conceptually separate so that changes in one channel would not automatically become assumptions about the state of another.

Features included device selection and switching, screen sharing, background replacement, picture-in-picture and reconnect handling. I paid attention to changes that happen during a live appointment: a selected microphone disappears, a user changes sharing permissions, or a real-time notification arrives while the call is already in progress.

The Internet/Intranet abstraction and the real-time state problem were related but distinct: **DI controlled which backend integration the feature layer used; the real-time workflow still had to handle asynchronous events and user-visible state consistently**.

## Reliability, accessibility and testing concerns

For a public institution, failure recovery and accessibility are part of service quality. A dropped call, ambiguous status indicator or keyboard-inaccessible control can prevent someone from completing an administrative procedure.

I worked to keep responsibilities separated between the UI, service implementations, real-time communication and application coordination. We used Azure Application Insights as part of observability, because real-time failures are difficult to diagnose from a user's report alone.

From a testing standpoint, the architecture creates two necessary dimensions. First, the shared frontend behavior should be exercised against the abstract service contract. Second, the Internet and Intranet implementations need their own integration checks to establish that each honors the expectations of the same feature layer. Real-time workflows also need transition-oriented scenarios, such as reconnecting or changing devices mid-call, rather than only a successful join-and-leave path.

These are the **engineering concerns and testing implications of the architecture**; they should not be read as a claim that a specific automated contract-testing suite existed unless verified against the project history.

## What I learned

This project reinforced a principle I now apply broadly: **when one frontend must operate against different infrastructures, the variation belongs at the dependency boundary, not inside UI components**. A shared service contract and dependency injection are not just Angular features; used carefully, they let a team protect the product's business logic from infrastructure differences.

It also taught me that solving the integration boundary does not eliminate the complexity of a real-time product. Backend separation, media state, business notifications and user recovery flows each need explicit ownership. The architectural work was about keeping those sources of complexity independent enough to evolve without breaking the whole experience.

> **Portfolio angle:** I architected an Angular video-consultation application for INPS, Italy's national social security institution, that operated against separate Internet and Intranet backends. By introducing shared abstract service contracts and selecting backend-specific implementations through Angular dependency injection, I kept a single frontend feature layer independent of its deployment context. I built the real-time experience around Azure Communication Services, SignalR, device management and session recovery.

## Details to verify before publishing

- The exact mechanism used to determine the Internet versus Intranet context and register the corresponding Angular providers (avoid describing it as a runtime switch or build-time switch without checking).
- Which specific service contracts were abstracted and whether they used abstract classes, injection tokens, or a combination.
- Any backend differences that shaped adapter design, if they can be described without disclosing internal APIs.
- Which reconnect behaviors were implemented in application code versus supplied by ACS.
- Any quantitative outcomes or automated cross-backend test coverage that can be confirmed and shared publicly.
