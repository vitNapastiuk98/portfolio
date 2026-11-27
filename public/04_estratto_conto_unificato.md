# Estratto Conto Unificato — Typed, Data-Driven Navigation Across Heterogeneous Domains

**Context:** A service within MyINPS Area Riservata, not a separate portal  
**My role:** Angular frontend implementation and component architecture  
**Stack:** Angular, TypeScript, OnPush, reactive forms, routing, dynamic components, generics, Sirio

## The engineering problem

A unified contribution statement has to present several pension and contribution domains without pretending they all share exactly the same data. The service includes sections such as *Riepilogo Contribuzione*, *Regime Generale*, *Gestione Pubblica*, *Gestione Separata*, *Fondo Clero* and *Spettacolo e Sport*.

The challenge was to provide one coherent navigation experience while preserving each section's distinct data model and behavior. The tabs were driven by service data, not just a hardcoded collection of visual controls.

## How I structured the solution

I used a common component contract to share the predictable mechanics — filtering, rendering boundaries and tab integration — while retaining precise types for each domain-specific section. The implementation involved an abstract generic `SectionBaseComponent<T>`-style pattern and typed section keys, rather than a single giant component filled with checks for every contribution regime.

For navigation, Angular child routes provided stable destinations. The tab model could be generated from structured service data, then rendered as desktop tabs or a mobile-friendly selection control. The same route remained the source of truth whichever visual control was used.

I also paid attention to how route changes feel. Switching between contribution sections is often an in-context navigation action; automatically moving the page to the top can be disruptive even when global navigation restores scroll position. This required considering local navigation behavior in the context of the broader app's router configuration.

## Tradeoffs and decisions

### A typed base component instead of duplicated implementations

**Benefit:** common mechanics stay consistent across contribution sections, while leaf components keep their own TypeScript contracts.

**Cost:** generics become harder at a dynamic rendering boundary. Angular's `NgComponentOutlet` and heterogeneous component registries cannot always retain the same specific type parameter across every entry. I had to reason carefully about mapped unions, key-specific types and where the shared boundary should deliberately abstract from leaf types.

The principle is to preserve strict types **inside each section**, rather than spreading `any` across the entire system merely to make a dynamic registry compile.

### Data-driven tabs instead of hardcoded navigation

**Benefit:** visible sections can follow available service data and permissions; the UI does not require a separate handwritten branch for every configuration.

**Cost:** the route table, tab registry and source data must agree. A valid tab label pointing to a missing or unsupported section is worse than a static configuration that fails at build time.

### One navigation model, two responsive presentations

Desktop tabs and a mobile select solve different space constraints, but they should not maintain separate notions of the selected section.

**Tradeoff:** responsive usability versus the integration work needed to synchronize focus, selected state, URL and history correctly.

### Performance versus implicit change detection

`OnPush` encourages clearer state ownership and avoids unnecessary rendering work, especially when sections include filters and potentially dense data. It also requires attention to immutable updates and observable or signal-driven state propagation.

## What I learned

The interesting part of an enterprise Angular UI is often where strong typing meets dynamic composition. It is possible to design a flexible, data-driven system without treating types as optional — provided the boundary between a common contract and domain-specific components is explicit.

> **Portfolio angle:** I built typed, data-driven Angular section navigation for a contribution-statement service within MyINPS, combining dynamic components, route-backed tabs, responsive behavior and domain-specific form/filter logic.

## Details to verify

- Final type-registry implementation and which sections used the common base directly.
- Whether specific scroll-navigation overrides were adopted in production.
- What can be disclosed about backend integration or exported document formats.
