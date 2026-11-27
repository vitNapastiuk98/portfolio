# Patronati SPA — Organizing a Permission-Aware Angular Application

**Context:** Minsait / Indra · Public-service workflow for patronati within the INPS ecosystem  
**My role:** Frontend architecture and implementation  
**Stack:** Angular 17-era architecture, standalone components, Signals, Router, guards, resolvers, interceptors, Sirio

## The problem

Applications used by professional intermediaries have a different rhythm from consumer websites. Users work through authenticated operations, switch between related views and depend on consistent navigation and permissions. As the application grows, route configuration, access checks, shared layout and UI state can become more tangled than the underlying components.

My goal was to keep the architecture legible: where does a piece of state belong, where is access decided, and what should a route guarantee before the corresponding view loads?

## How I approached it

I organized the application around Angular's **standalone composition model** and made routing a central architectural concern. Guards, resolvers and interceptors had clearly different responsibilities: access decisions, route-required data, and cross-cutting HTTP behavior respectively.

Signals provided a compact way to represent UI state shared by elements such as breadcrumbs, side navigation and tabs. I preferred to derive visible navigation from route and application state rather than having every component independently reconstruct the same information.

The shared shell assembled headers, footers and navigational structures around feature content. The important boundary was making those shared elements reusable without making them responsible for business operations they should not own.

## Choices and tradeoffs

### Standalone components instead of an NgModule-heavy structure

**Benefit:** more direct imports and clearer feature dependencies; easier to see which component or provider belongs to a route.

**Cost:** disciplined boundaries still matter. Standalone syntax does not automatically prevent large shared imports or accidental coupling across features.

### Signals for local/shared UI state

**Benefit:** computed state can make navigation relationships readable and minimize manual subscriptions for synchronous view state.

**Cost:** signals do not replace every asynchronous workflow. HTTP and event streams still need appropriate RxJS operators and cancellation semantics. The useful question is *who owns the state*, not *which reactive API is newest*.

### Guards, resolvers and interceptors as separate boundaries

**Benefit:** routing remains predictable; components can assume required preconditions where appropriate, and cross-cutting request behavior is kept out of presentation code.

**Cost:** too much work in a resolver can delay navigation; guards cannot substitute for backend authorization; interceptors can become hard to reason about when they accumulate business rules.

### Shared navigation versus feature autonomy

**Benefit:** users get coherent breadcrumbs, sidebars and tabs across the application.

**Cost:** centralizing every route-specific exception creates a fragile global configuration. I approached the shared shell as a consumer of feature metadata, not the owner of every feature's business rules.

## Engineering edge cases

Route transitions raise details that are easy to overlook: restoring scroll appropriately, keeping selected tabs synchronized with the URL, reacting to changed permissions, and avoiding transient UI states while route data loads. All of these are more easily solved when navigation state has one authoritative source.

Accessibility reinforces those architectural boundaries. A reusable tab or breadcrumb component should have keyboard and semantic behavior built in, so features do not need to rediscover it.

## Lesson

A maintainable Angular application is shaped less by the number of folders than by the **clarity of the responsibilities between routing, data, authorization and presentation**. Signals and standalone components make those boundaries easier to express, but architecture still depends on deliberate ownership.

> **Portfolio angle:** I worked on a modern Angular SPA for public-service intermediaries, applying standalone components, route boundaries, Signals and reusable navigation patterns to keep authenticated workflows maintainable.

## Details to verify

- The exact Angular version used at final release and the size of the feature area owned.
- Which resolver, guard and permission policies were implemented versus inherited.
- Any concrete performance or maintenance improvements that can be measured.
