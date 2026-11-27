# Writing guidance for Codex

This directory documents work projects and engineering decisions. Treat all case studies as **source notes**, not permission to hallucinate missing architecture or outcomes.

- Work in a first-person, technically specific, direct voice. Explain engineering tradeoffs in context, not as interchangeable buzzwords.
- For STE, preserve the central Internet/Intranet dual-backend architecture: shared abstract service contracts resolved to separate concrete services through Angular DI. Do not reduce the story to ACS/SignalR integration or assume a specific runtime/build-time switching mechanism.
- Preserve known project boundaries: Estratto Conto Unificato is part of MyINPS; Sirio is shared UI infrastructure; Brochesia B View, B Step and AR/video are distinct topics.
- At first mention for readers outside Italy: "INPS, Italy's national social security institution".
- Avoid exposing internal agency code, APIs, credentials or confidential documentation.
- Do not imply the author built all 400+ Sirio consuming services, or that all 100+ grant workflows were personally authored.
- A 'details to verify' section is an editorial hold, not a factual source.
- Do not add performance metrics, adoption counts, API or security design decisions without direct evidence.
- Prefer factual, self-contained case studies over self-praise or template phrases.
