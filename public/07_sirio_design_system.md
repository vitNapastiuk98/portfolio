# Sirio Design System — Reuse Across Angular and Framework Boundaries

**Context:** Minsait / Indra · INPS design-system ecosystem  
**My role:** Shared library development, integration, maintenance and adoption support  
**Stack:** Lit, Web Components, Angular wrappers/integration, TypeScript, accessibility tooling, package publishing

## The problem

A public institution's digital services cannot scale through copy-pasted buttons, dialogs and form fields. Sirio serves a very large ecosystem — more than 400 services are associated with the design system — and teams need visual consistency, predictable behavior and accessibility without coordinating every application release.

The architectural difficulty is that the consuming applications do not all run the same version of Angular, or even necessarily the same framework. A shared component needs a stable public contract even as implementation details and consuming stacks evolve.

## How I approached the work

My work covered Sirio's Web Component and Angular library integration, maintenance and component development. I treated components as **products with consumers**, not as snippets of internal markup. Public inputs, outputs, focus behavior, semantic roles and packaging are part of the API.

Lit-based Web Components provide a browser-level integration boundary; Angular integration makes them ergonomic for Angular applications, including forms and event handling. The focus was on building reusable components and supporting adoption across different projects and framework versions.

Components I worked with included notifications, tags, pagination/pagers, expandable panels, title bars, dropdowns, cards, step progress, headers/footers, dialogs, autocomplete, collapse and tooltips. Library version upgrades and Angular compatibility also required attention to release and dependency behavior.

## The tradeoffs

### Web Components for portability versus framework-native ergonomics

**Gain:** framework-agnostic distribution and a smaller requirement to rewrite components for each consuming framework.

**Cost:** event models, form integration, property/attribute behavior, focus management and styles need careful bridging. Angular developers should not be forced to reason about raw custom-element internals for routine use.

### Centralized component behavior versus application customization

**Gain:** a single accessibility or interaction fix can benefit many services.

**Cost:** overly rigid components encourage workarounds. I think good component APIs offer intentional extension points without exposing every internal DOM detail.

### Versioned packages versus copy-paste freedom

**Gain:** consumers can adopt changes intentionally and applications can manage their dependency tree.

**Cost:** changes must be evaluated for backward compatibility. A visually small modification — a DOM restructure, renamed event or altered focus order — can be a breaking change for consumers.

### Strict accessibility behavior versus visual-only implementation

A design-system dialog or autocomplete must work with keyboard input, screen readers and focus movement. A shared component magnifies mistakes as well as fixes.

**Tradeoff:** more up-front testing and specification work versus preventing repeated local accessibility regressions across the ecosystem.

## Engineering priorities

For library work I care about contract-level tests, semantic HTML, ARIA only where necessary, keyboard behavior, visible focus, event consistency and compatibility across host frameworks. Dependency and release management are part of product quality, not just CI housekeeping.

The most useful mental model is to treat the design system as **infrastructure for product teams**. Its success depends both on the component code and on whether teams can adopt, understand and safely upgrade it.

## Lesson

Cross-framework reuse is a boundary-design problem. Web Components solve a large part of distribution, but the developer experience still depends on thoughtful wrappers, documented contracts and disciplined releases.

> **Portfolio angle:** I contributed to Sirio's Lit Web Components and Angular integrations, helping deliver accessible, reusable UI infrastructure for a large public-service application ecosystem.

## Details to verify

- Which components I authored, extended or primarily maintained, separately.
- Exact release/compatibility responsibility and test pipelines attributable to my work.
- Whether counts should describe ecosystem adoption, not apps personally migrated.
