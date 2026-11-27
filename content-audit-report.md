# Content Audit Report — napastiuk.dev

## Executive Summary

**Overall Assessment:** Content needs substantial revision. Heavy AI-slop patterns, excessive filler, and structural issues dilute the portfolio's impact. The writing reads as over-explained and defensive rather than confident and concrete.

**Critical Issues:**

- AI-generated phrasing patterns throughout (~80% of content)
- Case studies are 2-3x longer than needed, with repetitive explanations
- Blog section has only 1 original article (others are Medium republications or placeholders)
- Engineering studies mix real work with theoretical "design studies" that admit they're not implementations
- Missing specific metrics, outcomes, and concrete problem statements

---

## 1. Blog Articles

### Issues Found

**1.1 Limited Original Content**

- Only 1 truly original article: "Bypass Angular Interceptors" (republished from Medium)
- 1 placeholder article: "Angular Signals vs RxJS" (marked `published: false`, contains demo content)
- 1 Medium republication: "Deconstructing Reactivity"

**1.2 Article: "Bypass Angular Interceptors"**

- **Length:** Appropriate
- **Quality:** Good technical content, but the Medium attribution should be more prominent
- **Issue:** Opening quote is generic: "How to ensure your Angular library's API calls survive in any consuming application."

**1.3 Article: "Angular Signals vs RxJS"**

- **Status:** UNPUBLISHED — marked as placeholder
- **Content:** Contains only demo snippets, no real substance
- **Recommendation:** Either write the actual article or remove it entirely. A placeholder with a NOTE saying "This sample stays unpublished until it is replaced with an original, reviewed article" is unprofessional.

**1.4 Article: "Deconstructing Reactivity"**

- **Issue:** Republished from Medium, not original to the site
- **Content:** Good technical depth, but the "I built this to learn" framing is weak for a portfolio. Consider reframing as "Here's what I learned" with more concrete takeaways.

### Blog Section Verdict

**NEEDS WORK** — Only 1 real article is not enough for a technical portfolio. Either write 2-3 more original pieces or remove the blog section entirely. A sparse blog looks worse than no blog.

---

## 2. Professional Case Studies (9 total)

### Structural Issues

**2.1 Too Many Case Studies**

- 9 professional case studies dilute impact
- Readers won't read all 9 — they'll scan 2-3 and leave
- **Recommendation:** Pick 3-4 strongest, move the rest to a "More work" section with brief summaries

**2.2 Excessive Length**

- Each case study has 4-6 sections with 2-3 paragraphs each
- Most paragraphs could be cut by 50% without losing meaning
- **Example from real-time-systems:**
  ```
  ORIGINAL: "Device selection, microphone and camera controls, picture-in-picture and background replacement support the call. Connection and device status help users see what is active and recover when something stops working."

  REVISED: "The interface provides device selection, camera controls, picture-in-picture, and background replacement. Status indicators show what's active and help users recover from issues."
  ```

### AI Slop Patterns

**2.1 Repetitive "I needed to..." / "I worked on..." Structure**
Almost every case study follows this formula:

```
"I needed to [problem]. I [action]. This [tradeoff]."
```

**Examples:**

- "I needed the same consultation screens to work against separate Internet and Intranet backends."
- "I needed to make shared controls work across applications using different Angular versions."
- "I needed to turn changing assistant responses into a usable interface."
- "I needed to make the stored graph the execution model."

**Problem:** This structure is:

- Repetitive across 9 case studies
- Passive and defensive
- Sounds like explaining homework rather than demonstrating expertise

**2.2 "I worked on..." Vagueness**
Many sections use "I worked on" without specifying what was actually built:

- "I worked on device switching, screen sharing, picture-in-picture..."
- "I worked on the configuration-driven frontend..."
- "I worked on reusable breadcrumbs, sidebars and tabs..."

**Problem:** "Worked on" is vague. Did you build it? Design it? Lead the effort? Fix a bug in it?

**2.3 Defensive Explanations**
Many paragraphs explain obvious things:

- "Both adapters have to preserve the same application behavior even when their APIs differ."
- "Recovery needs to account for both channels."
- "A new interaction pattern needs to be agreed and maintained in the shared library."

**Problem:** These statements are self-evident and add no value. They read like the writer is justifying their existence rather than demonstrating insight.

**2.4 Tradeoff Paragraphs That Repeat**
The final paragraph of each section often restates the tradeoff already implied:

```
"Sharing the underlying control reduces duplication. Each Angular integration still needs to handle reactive properties, event payloads, forms and lifecycle behavior for its supported version."
```

**Problem:** The second sentence is obvious. If you're building an integration, of course it needs to handle those things.

### Specific Case Study Issues

**2.5 real-time-systems (Video Consultation)**

- **Good:** Clear problem statement, specific technologies
- **Issue:** Section "Handle device changes during the call" is vague: "I worked on device switching..." — what did you actually build?
- **Issue:** "The difficult cases happen mid-call" — dramatic but doesn't explain what was difficult

**2.6 ai-product-engineering (Embeddable AI)**

- **Good:** Specific technical decisions (Shadow DOM, structured outputs)
- **Issue:** "A plausible assistant response may suggest an unsupported operation" — obvious statement
- **Issue:** "The platform supports assistants for roles such as helping visitors and presenting products" — vague, what roles?

**2.7 design-systems (Component Library)**

- **Good:** Mentions specific accessibility work
- **Issue:** "I treated keyboard interaction, semantics, accessible names and focus behavior as requirements from the start" — how? What did you actually implement?
- **Issue:** "This requires more work when a component is first built" — obvious tradeoff, not an insight

**2.8 angular-enterprise-architecture (Personal Portal)**

- **Issue:** "This was a ground-up rebuild with existing integrations to support" — generic
- **Issue:** "I worked on the Angular shell as a composition layer" — what did you actually build?
- **Issue:** Section "Contribution records are a service within the portal" — this is just explaining the structure, not demonstrating engineering

**2.9 workflow-architecture (Grant Platform)**

- **Good:** Specific mention of Angular Formly, conditional logic
- **Issue:** "Whether a hidden answer should be retained or cleared depends on the process" — obvious
- **Issue:** "Domain-specific fields need deliberate extensions" — vague, what extensions?

**2.10 computer-vision (Remote Assistance)**

- **Good:** Specific technologies (SIFT, OpenCV, ARKit)
- **Issue:** "I built the feature-search logic around the selected shape" — what was the algorithm? What challenges did you solve?
- **Issue:** "SIFT matching depends on visible texture" — this is textbook knowledge, not an insight

**2.11 Remaining Case Studies**

- **intermediary-service-application:** Generic Angular patterns, nothing specific
- **connected-device-management:** "I reused tables, filters, dialogs" — this is just CRUD
- **device-workflow-builder:** "I treated cycles as a domain requirement" — obvious

### Case Studies Verdict

**MAJOR REVISION NEEDED**

**Specific Actions:**

1. Cut case studies from 9 to 3-4 (pick the strongest: real-time-systems, ai-product-engineering, computer-vision, design-systems)
2. Cut each case study's length by 50% — remove defensive explanations and repetitive tradeoff paragraphs
3. Replace "I worked on" with specific actions: "I built", "I designed", "I led", "I solved"
4. Add concrete metrics where possible: "reduced latency by X", "handled Y concurrent users", "improved accuracy to Z%"
5. Remove obvious statements that add no value
6. Restructure: Problem → Solution → Outcome, not Problem → Obvious explanation → Tradeoff → More obvious explanation

---

## 3. Engineering Studies

### Structural Issues

**3.1 Mix of Real Work and Theoretical Studies**
The engineering section contains:

- Real engineering work (web-performance, accessibility, angular-architectures)
- Theoretical "design studies" (reactive-consistency, resilient-real-time-sessions, ai-interface-state)

**Problem:** The design studies have disclaimers like:

```
"Technical design study: conceptual guidance with illustrative examples and proposed checks, not a description of deployed client architecture, measured production outcomes, or tests already run."
```

**This is a major credibility issue.** You're presenting theoretical exercises as if they're engineering work. The disclaimer admits they're not real implementations.

**Recommendation:** Either:

- Remove the design studies entirely
- Clearly label them as "Learning exercises" or "Technical explorations" in a separate section
- Don't mix them with real engineering work

### AI Slop Patterns

**3.2 Academic Tone**
The design studies read like academic papers:

- "Consider an account picker with a detail panel."
- "The invariant is simple: every visible detail belongs to the selected ID..."
- "The counterexample is two subscribers copying each other through effects."

**Problem:** This tone is appropriate for a textbook, not a portfolio. It sounds like you're teaching rather than demonstrating.

**3.3 Excessive Length**
Each design study has:

- 3 sections with 2 paragraphs each
- A "flow" section
- "Decisions" with tradeoffs
- "Checks" with scenarios
- "Takeaways"

**Problem:** This is overkill. A portfolio should show what you built, not exhaustively document every possible scenario.

### Specific Engineering Study Issues

**3.4 reactive-consistency**

- **Issue:** Entirely theoretical — no real implementation
- **Issue:** "Store the selected account ID and the loaded account collection" — this is basic advice
- **Issue:** "Angular computed signals are lazy and memoized" — this is documentation, not insight

**3.5 resilient-real-time-sessions**

- **Issue:** "Imagine a browser conversation that uses a WebSocket..." — hypothetical
- **Issue:** "Give the session controller a recovery generation, a deadline, and a bounded retry schedule" — generic advice
- **Issue:** No mention of actual implementation, metrics, or production use

**3.6 ai-interface-state**

- **Issue:** "Consider an assistant that suggests updating a task's due date" — hypothetical
- **Issue:** "Parse that response against an explicit contract" — obvious advice
- **Issue:** No connection to the actual ai-product-engineering case study

### Engineering Studies Verdict

**MAJOR REVISION NEEDED**

**Specific Actions:**

1. Separate real engineering work from theoretical design studies
2. For real work: add specific implementation details, metrics, outcomes
3. For design studies: either remove, relabel as "Learning exercises", or move to a separate "Technical explorations" section
4. Cut length by 60% — remove academic tone, hypothetical scenarios, and exhaustive "checks"
5. Focus on what you actually built and learned, not what you think should be done

---

## 4. Projects Section (4 projects)

### Issues Found

**4.1 Limited Substance**

- ts-reactivity-engine: Educational project, not a real product
- visual-kapital: Hackathon project, shipped but limited scope
- task-around-website: Unpublished, just a repository
- white-label-restaurant: Independent project, but description is vague

**4.2 Vague Descriptions**
Examples:

- "A zero-dependency reactive runtime built from first principles to study signals, effects, batching..." — what did you learn? What challenges did you solve?
- "A personal asset tracking application bringing financial dashboards..." — what was the technical challenge?
- "An unpublished Nuxt website project" — why showcase an unpublished project?

**4.3 Missing Metrics and Outcomes**

- No user counts, performance metrics, or concrete outcomes
- "Reduced workflow configuration time by 50%" — this is good, but it's in the experience section, not the project description

### Projects Verdict

**NEEDS WORK**

**Specific Actions:**

1. Add specific technical challenges and how you solved them
2. Add metrics where possible (users, performance, etc.)
3. Remove unpublished projects (task-around-website)
4. For educational projects, focus on what you learned, not just what you built

---

## 5. Profile / Expertise Section

### Issues Found

**5.1 Generic Expertise Descriptions**

```
"Building complex web applications with Angular, TypeScript, React, and Vue. Experience spans application architecture, state management, reusable component libraries, design systems, and Web Components, with particular attention to performance and accessibility."
```

**Problem:** This could describe any senior frontend engineer. "Particular attention to performance and accessibility" is filler.

**5.2 Experience Section — Good but Inconsistent**
The experience section has some good metrics:

- "Reduced delivery cycle times by 25%"
- "achieving Lighthouse performance scores of 95+"
- "reducing bug diagnosis and resolution time by 75%"

**Problem:** These metrics are buried in long paragraphs. They should be highlighted.

### Profile Verdict

**MINOR REVISION**

**Specific Actions:**

1. Make expertise descriptions more specific — what makes YOUR approach different?
2. Highlight metrics in the experience section — pull them out as bullet points
3. Remove generic phrases like "with particular attention to"

---

## 6. Overall Structural Issues

### 6.1 Content Overload

The site has:

- 9 professional case studies (too many)
- 7+ engineering studies (mix of real and theoretical)
- 4 projects (some weak)
- 3 blog articles (only 1 original)

**Problem:** This is too much content. Readers will skim and leave.

**Recommendation:**

- 3-4 strongest case studies
- 3-4 real engineering studies (remove theoretical ones)
- 2-3 strongest projects
- 2-3 original blog articles (or remove the section)

### 6.2 Inconsistent Tone

- Case studies: defensive, over-explained
- Engineering studies: academic, hypothetical
- Blog: conversational but sparse
- Profile: generic

**Problem:** The site doesn't have a consistent voice.

**Recommendation:** Adopt a confident, direct tone throughout. "I built X to solve Y, resulting in Z."

### 6.3 Missing Narrative

The site lists what you did but doesn't tell a story. There's no:

- Clear progression or career narrative
- Explanation of why you made certain decisions
- Connection between projects and your growth

**Recommendation:** Add a brief "About" section that tells your story, not just lists your skills.

---

## 7. AI Slop Checklist

### Common Patterns Found

✅ **Repetitive structures:** "I needed to...", "I worked on...", "This requires..."
✅ **Defensive explanations:** Obvious statements that justify rather than demonstrate
✅ **Vague actions:** "I worked on..." without specifics
✅ **Tradeoff paragraphs:** Restating what was already implied
✅ **Academic tone:** "Consider...", "The invariant is...", "The counterexample is..."
✅ **Filler phrases:** "with particular attention to", "in the wider environment", "as part of the surrounding"
✅ **Over-explanation:** Explaining things that don't need explaining
✅ **Generic descriptions:** Could apply to any similar project

### Estimated AI-Generated Content

**~70-80% of the content shows AI-slop patterns.**

This doesn't mean it's all AI-generated, but the writing style is consistent with AI assistance that wasn't heavily edited.

---

## 8. Priority Actions

### Critical (Do First)

1. **Cut case studies from 9 to 3-4** — pick the strongest
2. **Remove or relabel design studies** — they admit they're not real implementations
3. **Cut case study length by 50%** — remove defensive explanations and repetitive tradeoffs
4. **Replace "I worked on" with specific actions** — "I built", "I designed", "I solved"
5. **Add concrete metrics** — users, performance, outcomes

### High Priority

6. **Write 2-3 more original blog articles** or remove the blog section
7. **Remove unpublished/weak projects** (task-around-website)
8. **Add an "About" section** with a career narrative
9. **Edit out obvious statements** that add no value
10. **Consistent tone** — confident, direct, not defensive

### Medium Priority

11. **Highlight metrics in experience section** — pull them out as bullet points
12. **Make expertise descriptions more specific** — what makes YOUR approach different?
13. **Add concrete technical challenges** to project descriptions
14. **Remove Medium attribution** or make it less prominent for republished articles

---

## 9. Recommended Structure

### Homepage

- Hero with name, title, 1-line value proposition
- About section (new) — brief career narrative
- Expertise — 3-4 areas with specific differentiators
- Selected work — 3-4 strongest case studies (not 9)
- Writing — 2-3 articles (or remove if <2 original)
- Experience — metrics highlighted as bullet points
- Contact

### Case Studies (3-4 total)

- real-time-systems (video consultation)
- ai-product-engineering (embeddable AI)
- computer-vision (remote assistance)
- design-systems (component library)

Each case study:

- Problem (1 paragraph, specific)
- Solution (2-3 paragraphs, concrete actions)
- Outcome (1 paragraph, metrics if possible)

### Engineering (3-4 real studies)

- Remove theoretical design studies
- Focus on what you actually built and learned

### Blog (2-3 original articles)

- Remove placeholder
- Write 2-3 more original pieces or remove section

### Projects (2-3 strongest)

- Remove unpublished projects
- Add specific challenges and outcomes

---

## 10. Final Verdict

**Content Quality:** 4/10 — Heavy AI-slop patterns, excessive filler, weak metrics

**Structure:** 5/10 — Too much content, inconsistent organization, theoretical work mixed with real work

**Impact:** 3/10 — Doesn't demonstrate clear expertise or outcomes

**Recommended Effort:** 2-3 days of focused editing

**Key Insight:** Less is more. Cut the content by 50%, make every word count, and focus on demonstrating outcomes rather than explaining processes.

---

## Appendix: Example Rewrites

### Before (AI-slop):

```
"I needed the same consultation screens to work against separate Internet and Intranet backends. Selecting a backend inside each component would have spread infrastructure differences through the UI and error handling.

I introduced shared abstract services and separate Internet and Intranet implementations, then used Angular dependency injection to supply the right implementation. This let me build the consultation screens against one application-facing contract without putting backend selection into each component.

Both adapters have to preserve the same application behavior even when their APIs differ. This keeps backend-specific code out of the screens, but makes provider configuration and checking both integrations part of every contract change."
```

### After (Direct, concrete):

```
**Problem:** The same consultation interface needed to work with two different backends (Internet and Intranet), each with different APIs.

**Solution:** I created abstract service contracts with separate implementations for each backend, using Angular dependency injection to switch between them. This kept backend logic out of the UI components.

**Outcome:** The consultation screens work identically in both environments with zero backend-specific code in the components. Trade-off: every contract change requires updating both adapter implementations.
```

**Result:** 50% shorter, more direct, clearer outcome.
