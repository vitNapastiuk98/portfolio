# Brochesia B View — A Manageable Control Plane for Connected Devices and Teams

**Context:** Brochesia  
**My role:** Grew from hands-on frontend contributor into technical lead; worked across frontend, backend and operational concerns  
**Stack:** Web frontend (Angular/React across the Brochesia ecosystem), APIs, user and organization management, device/licence workflows

## The business problem

A remote-assistance product needs more than a working video call. Companies must manage people, groups, organizations, permissions, licenses and devices. As soon as several customers and teams share one platform, the administrative experience becomes part of the product's reliability and security.

B View was the management surface for this ecosystem. It connected the everyday questions — who can use what, with which device, in which organization — to operational workflows that customers needed to carry out without contacting engineering.

## How I approached it

I treated B View as a **domain management application** rather than a collection of unrelated CRUD screens. Organizations, groups, users, devices and licenses form a connected data model. A UI operation may be valid for one organization or role and invalid for another.

My work at Brochesia expanded significantly: after joining as a junior engineer I took responsibility for increasingly broad parts of the product, later reviewing code, mentoring and coordinating technical work. That progression influenced how I thought about administrative features — not just completing screens, but ensuring patterns could be reused and maintained by others.

The approach that scales is to keep list/detail views, filters and permission-sensitive actions consistent, while resisting the urge to put every domain operation in a single generic abstraction. The UI should reflect domain relationships clearly; the backend remains authoritative for permission and integrity rules.

## Tradeoffs and design considerations

### Shared management patterns versus explicit domain behavior

Reusable tables, dialogs and forms reduce repetition. But a device assignment is not equivalent to editing a user's display name, even if both are presented through a dialog.

**Tradeoff:** reuse of presentation primitives versus keeping domain-specific validation and workflows visible in feature code.

### Hierarchical organizations and groups versus simple flat ownership

Hierarchical relationships let companies model real teams and permissions, but can make navigation and access rules complicated.

**Tradeoff:** flexibility for enterprise customers versus explicit scoping of queries, actions and visible data.

### Operational convenience versus least privilege

Administrators need efficient bulk-like workflows and quick access to devices or licenses. At the same time, permission checks cannot depend solely on hidden frontend controls.

**Tradeoff:** ease of administration versus careful authorization boundaries and confirmation flows for impactful operations.

### Platform evolution versus compatibility

A connected hardware/software product often evolves through new device types, licenses and user needs. Shared management patterns should allow that growth without requiring a complete redesign of the admin app each time.

## What shaped quality

I think of management interfaces as **high-consequence productivity tools**: validation, empty states, clear labels, predictable editing and safe destructive actions matter more than novelty. Good admin UX reduces support burden by making the state of the system legible.

Because I had experience across deployment and monitoring as well as frontend, I learned to think beyond what a UI function does locally: which API contract it depends on, how a failed update is reported, and how to trace a problem when customer data or device state does not match expectations.

## Lesson

Enterprise administration is domain modeling expressed through UI. It becomes maintainable when ownership, permissions and shared patterns are explicit — and when abstractions do not hide business rules.

> **Portfolio angle:** At Brochesia, I helped build and lead the management experience behind connected-device and remote-assistance products, covering organizations, users, groups, licenses, permissions and devices.

## Details to verify

- Exactly which B View modules were implemented directly by me.
- Framework/version choices specific to B View versus the wider Brochesia product family.
- Safe, credible customer or deployment counts.
