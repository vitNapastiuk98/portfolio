# Professional Engineering Project Notes

A curated set of **first-person, technical Markdown case studies** based on real professional projects. Designed as input for Codex, portfolio writing, interview preparation and longer architecture retrospectives.

## Main case studies

| Project | Main engineering theme | File |
|---|---|---|
| Sportello Telematico Evoluto | Internet/Intranet backend abstraction via Angular DI; real-time consultation state | `01_sportello_telematico_evoluto.md` |
| Welfare in Cloud | Schema-driven forms and configurable administrative workflows | `02_welfare_in_cloud.md` |
| MyINPS Area Riservata | Ground-up portal rebuild; shared shell and service boundaries | `03_myinps_area_riservata.md` |
| Estratto Conto Unificato | Strict typing, dynamic sections, router-backed responsive navigation | `04_estratto_conto_unificato.md` |
| Patronati SPA | Standalone Angular architecture, signals, access and routing concerns | `05_patronati_spa.md` |
| CAF Appointment Flows | Domain-driven slot and modality selection | `06_caf_appointment_flows.md` |
| Sirio Design System | Lit Web Components, Angular integration, contracts and accessibility | `07_sirio_design_system.md` |
| HeyVista.ai | Structured generative UI, safe actions, embeddable AI experiences | `08_heyvista_ai.md` |
| Brochesia B View | Enterprise administration and connected-device control plane | `09_brochesia_b_view.md` |
| Brochesia B Step | Graph-based workflow builder and device synchronization | `10_brochesia_b_step.md` |
| Brochesia Remote Assistance / AR | WebRTC, Kurento, SIFT feature tracking and realtime overlays | `11_brochesia_remote_assistance_ar.md` |
| White-Label Restaurant Platform | Multi-tenant product design and full-stack workflows | `12_white_label_restaurant_platform.md` |

## Partial record

- `13_clover_pos_applications.md` is an **explicit scaffold**, not a publish-ready narrative. Specific features, implementation and outcomes need personal verification.

## How these documents are written

- **Confirmed project facts** (role, technologies and work described previously) form the base.
- **Technical tradeoffs** describe the tension and rationale that the work implies, without pretending an undocumented comparison or benchmark was formally performed.
- **Details to verify** call out anything that should be reconciled with the original code, PRs, actual deployment history or personal recollection.
- **No fabricated numbers.** Counts are used only where documented; no invented CVW, latency, business impact or conversion improvements are introduced.
- **No private code or secrets.** This is conceptual architecture, not a reproduction of internal code or non-public business information.

## Relationship between projects

Sportello Telematico Evoluto uses shared abstract service contracts and Angular DI to resolve separate Internet and Intranet backend implementations; this is its main architectural case study, not merely a real-time video integration.

MyINPS Area Riservata is the larger portal context. **Estratto Conto Unificato is one service within MyINPS**, and should not be presented as a standalone platform. Brochesia B View, B Step and its remote-assistance/AR capabilities are complementary but distinct engineering stories inside the Brochesia ecosystem.

## Publishing precautions

When writing for an international audience, introduce INPS as **Italy's national social security institution** instead of leaving the acronym unexplained. Do not present unreleased implementation details, confidential interfaces, internal infrastructure or unpublished architectural specifics as public facts. Check the sections marked *Details to verify* before publishing. Keep authorship and ownership claims proportional to work personally performed.

## Suggested Codex use

Point Codex at this directory and ask it to produce individual case-study pages or a consistent portfolio narrative, but tell it to preserve technical precision, avoid generic claims, and **not invent architecture, impact numbers or features**. To strengthen a specific story, provide repository context or your own corrections and update the Markdown source first.

Example prompt:

```text
Read README.md and all engineering case studies in this directory.
Treat them as source material, not proof of any undocumented implementation.
Build an engineering-case-study section that explains the problem, my approach,
architectural decisions, explicit tradeoffs, failure modes and lessons.
Use the "Details to verify" notes as unanswered questions, never as facts.
Do not add invented metrics, architecture diagrams, claims or private code.
Explain INPS to international readers; keep Estratto Conto Unificato inside MyINPS.
Preserve my first-person technical voice, avoid generic marketing language.
```
