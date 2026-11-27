# CAF Appointment Flows — Modeling Availability Without Misleading Users

**Context:** Minsait / Indra · INPS / CAF-related frontend workflows  
**My role:** Angular frontend implementation, data adaptation and interaction logic  
**Stack:** Angular, TypeScript, API-driven booking data, reactive UI

## The problem

Booking an appointment looks straightforward until the data contains multiple branches: which office (*sportello*) is selected, which days are available, which time slots exist on a given day, and which service modalities — in person, web meeting or telephone — are valid for each particular slot.

The risk is a UI that **looks** correct while offering a choice that the selected appointment cannot actually support. For administrative services, this creates avoidable confusion before a citizen ever reaches an operator.

## My approach

I reasoned from the underlying data relationships instead of hardcoding choices at the page level. Availability belongs to a specific day and office; modality belongs to the chosen slot. The frontend should progressively narrow the user's choices as they make selections, while representing unavailable states explicitly.

During implementation I used representative mocked backend data to reproduce edge cases: available and unavailable days, time slots with only one modality, slots supporting web meetings, and records with empty modality fields. That made it possible to verify whether the UI was faithfully interpreting the source data rather than relying on assumptions from the happy path.

## Decisions and tradeoffs

### Slot-level modality instead of global defaults

The key constraint is that a slot may have a narrower list of modalities than the service overall. If the selected slot says *Presenza* only, the UI should not silently expand it into telephone or web meeting choices.

**Tradeoff:** simpler generic defaults versus correctness of the actual booking contract. I favored correctness and explicit handling of missing data.

### Normalized presentation values versus the backend vocabulary

Users should see meaningful labels; APIs may communicate modes through values such as `Presenza`, `WebMeeting`, or compact codes. A small, typed normalization boundary prevents repeated string logic in several components.

**Tradeoff:** one additional mapping layer versus fewer inconsistent checks scattered across the UI.

### Progressive selection versus preloading every combination

A dependent flow — office, day, time, modality — maps naturally to user intent. However, each upstream change should invalidate or re-evaluate downstream selections.

**Tradeoff:** an intuitive booking sequence versus explicit reset and validation rules to avoid submitting stale combinations.

## Failure cases I focused on

The most dangerous bug is not a crash; it is offering a plausible but invalid option. I therefore treated empty modality arrays, stale selections, contradictory availability and unavailable slots as legitimate states to test.

I also cared about communicating *why* a choice was unavailable, rather than simply disabling controls without context. Responsive controls and clear focus management matter when the booking process includes several dependent selections.

## Lesson

Good frontend modeling is a form of domain modeling. Once the relationships between office, date, slot and modality are explicit, both the UI and the test cases become more reliable.

> **Portfolio angle:** I developed data-driven booking logic for public-service appointment flows, ensuring that time-slot availability and appointment modality stayed consistent with the backend's actual constraints.

## Details to verify

- Which booking modules reached production and which mocked cases were development fixtures.
- The final API contract, normalization layer and date-availability strategy.
- Whether the public-safe project name should be 'CAF appointment flows' or a broader INPS service description.
