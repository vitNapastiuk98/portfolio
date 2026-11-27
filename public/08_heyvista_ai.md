# HeyVista.ai — Turning Agent Outputs Into Safe, Composable Interfaces

**Context:** CSI Works  
**My role:** Frontend architect and lead; took the idea through product architecture and implementation; collaborated on backend behavior and contracts  
**Stack:** Angular, TypeScript, Angular Elements / Web Components, schema-driven UI, RAG-backed assistants, structured LLM outputs, backend-controlled actions, Playwright

## The problem

A useful AI assistant cannot end at a chat bubble. It may need to show a product, ask for a decision, collect structured input or trigger an allowed business action. Hardcoding each possible response as an application page does not scale, but letting generated content dictate arbitrary executable behavior is not acceptable either.

The challenge was to build an assistant experience that could be **embedded into third-party sites**, render a changing set of content types and guide users through multi-step interactions — while preserving application control over what the assistant was allowed to do.

## My approach

I helped translate an initial product idea into a working system by exploring the interaction model, defining frontend architecture, collaborating on backend contracts and building the frontend. Instead of coupling the product to plain-text AI responses, I used a **schema-driven generative UI**: the assistant provides structured output; the frontend selects known UI renderers; actions go through controlled application behavior.

The design covered ten content types, five business-action categories and twenty documented interaction scenarios. These numbers mattered less as a score than as a sign of a deliberate vocabulary: the product had a finite set of things it knew how to render and do.

I packaged the assistants as Angular Elements / Web Components so they could be embedded in other websites. That made the integration boundary a major design concern: the host site should not need to adopt the assistant's Angular app, routing or internal state model.

I also approached assistant interactions as **revisable workflows**. The agent could propose a next step and adapt as the user supplied information; the UI needed to preserve context without treating each new message as an isolated card.

## The architectural tradeoffs

### Typed renderer registry versus unrestricted HTML generation

**Gain:** predictable layouts, a consistent design vocabulary and the ability to test each UI renderer.

**Cost:** new experiences require adding or extending supported schemas and components. That constraint is intentional: a bounded renderer is safer and easier to maintain than arbitrary model-generated UI code.

### Backend-whitelisted actions versus agent autonomy

The model may suggest that an action is appropriate, but it must not be able to execute arbitrary commands or choose uncontrolled API operations. I designed around **known action categories and backend-approved capabilities**.

**Tradeoff:** reduced autonomy and more explicit contracts versus stronger safety, auditability and predictable business behavior.

### Web Component embedding versus direct Angular integration

**Gain:** a distributable assistant that can be inserted into different sites with substantially less integration work.

**Cost:** styling isolation, configuration, event contracts, authentication context and bundle behavior become product concerns at the integration boundary.

### One schema-driven UI versus bespoke experiences for each use case

**Gain:** a common system can support assistant roles such as helper and merchandiser without duplicating every interaction path.

**Cost:** the common schema must remain expressive enough to handle real use cases without degenerating into a confusing set of exceptions.

### Agent planning versus user-controlled workflow

**Gain:** multi-step assistance can adapt when intent or available information changes.

**Cost:** the frontend needs explicit loading, confirmation, cancellation, error and revision states. It should never silently assume an agent's proposal is equivalent to user consent.

## Testing and operational quality

I connected engineering quality to the UI vocabulary. Each renderer can be tested for keyboard behavior, responsive layout, error states and accessibility. Playwright-based checks are useful for verifying that structured output results in an actual operable interface, not just valid JSON.

I also distinguished three kinds of failure: an invalid model response, a valid response containing unsupported UI/action types, and a backend action failure. A robust assistant should respond differently to each instead of collapsing them into "Something went wrong."

## Lesson

Generative UI succeeds when the model is **creative within an intentionally limited product grammar**. The foundation is not the prompt alone; it is the contract between model output, typed rendering, business actions and human confirmation.

> **Portfolio angle:** I architected and implemented HeyVista.ai's embeddable agentic frontend: structured LLM outputs became typed UI, while real business actions remained constrained by backend-approved contracts.

## Details to verify

- Specific hosting and embedding integrations available to show publicly.
- The methodology behind any reported integration-time reduction; do not publish a percentage without baseline.
- Exact division between implemented action categories and scenarios documented as design coverage.
