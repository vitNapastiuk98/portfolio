# Welfare in Cloud — Forms Driven by the Process, Not by Deployments

**Context:** Minsait / Indra · INPS (Italy's national social security institution)  
**My role:** Frontend engineering for configurable grant-application flows  
**Stack:** Angular 16, TypeScript, Angular Formly, reactive forms, JSON-driven configuration, Sirio

## The product problem

A grant application is not one static form. Each *bando* (grant or benefit call) can have different eligibility questions, attachments, sequence of steps, validation rules and deadlines. The citizen-facing application is only one side of the process; staff also need to review applications in an *istruttoria* workflow.

The conventional approach — hardcode every variation into Angular components — makes policy changes expensive. It couples a change in administrative configuration to a new frontend release, even when the fundamental UI behavior is the same.

## How I approached it

I worked with a model in which the frontend renders a flow described by configuration rather than implementing every individual grant as a standalone screen. Angular Formly provided the dynamic form layer, while the application orchestrated the multi-step workflow, state and interaction with backend-defined data.

The crucial separation is between **the process definition** and **the rendering engine**. The configuration describes the fields and their properties; Angular components provide reusable behavior, validation presentation, layout and accessibility. A step should be understandable as data, without requiring its own bespoke deployment.

I also treated the workflow as more than form rendering. Users need to move between steps, understand where they are, receive useful errors, and maintain coherent answers when a conditional branch changes the questions shown. On the staff side, the review dashboard has a different information density and task model from citizen input.

## Decisions and tradeoffs

### Schema-driven UI instead of a component per grant

**Gain:** the same frontend can adapt to many calls for applications, with changes driven from the backend rather than a new build. The platform was intended to support 100+ grant workflows.

**Cost:** the schema becomes a product interface of its own. It needs a stable contract, validation, defaults, migration discipline and useful errors when configuration is incomplete or inconsistent. A configuration-driven app does not eliminate complexity; it moves complexity from templates into the schema and its interpreter.

### Generic controls with domain-specific escape hatches

Most fields should use common components so accessibility and design-system fixes propagate. But public-service forms sometimes contain rules or interactions that are too specific to express cleanly as simple field types.

**Tradeoff:** broad reuse versus the risk of building an overly abstract DSL. My preferred boundary is a small set of well-defined field types and extensions, rather than arbitrary executable behavior inside configuration.

### Flexible workflows versus safe validation

Conditional questions are useful only when the submitted data remains coherent. When a branch disappears, the implementation needs a clear rule for hidden values, cross-field dependencies, required fields, and errors reported by the backend.

**Tradeoff:** business flexibility versus stricter runtime checks and testing of combinations that are not visible in any one static screen.

### Backend-configurable processes versus frontend release control

Empowering administrators to change flow configuration shortens feedback loops. But it creates a new dependency: the UI must be able to recognize an unsupported schema version and fail intelligibly rather than quietly rendering the wrong form.

## Quality concerns

I think of these workflows as **decision trees presented as accessible forms**. Testing one screenshot per step is insufficient. The important tests exercise conditional paths, backwards navigation, incomplete applications, error recovery, keyboard focus after step changes and consistent validation messages.

The design system matters here because reusable inputs, error summaries and step indicators turn accessibility into a shared implementation concern instead of repeating it across each grant.

## What I took away

Configuration-driven interfaces work best when the schema is intentionally constrained. The architectural achievement is not that the page can render a JSON object; it is that new business variants can be introduced while the user experience remains predictable and the contract remains testable.

> **Portfolio angle:** I helped engineer a configurable Angular grant platform where backend-defined workflows and Formly-based fields allowed new *bandi* to be represented without deploying a dedicated frontend for each variation.

## Details to verify

- Exact schema versioning, validation and migration mechanisms used in production.
- Whether draft persistence and conditional value clearing followed explicit backend rules.
- Publicly shareable counts of grant types supported and release-frequency improvements.
