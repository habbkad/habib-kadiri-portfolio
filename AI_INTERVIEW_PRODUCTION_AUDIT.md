# AI Interview Assistant: audit and production requirements

**Assessment date:** 10 December 2026  
**Assessment scope:** portfolio description and previously observed frontend prototype. The application's source repository and runnable local project were not available during this review.

## What is currently evidenced

- The portfolio describes a React + TypeScript frontend prototype.
- The described interface includes interview practice, mock questions, a mock-session flow, a live-interview coaching workspace, and a responsive dashboard.
- The previously inspected prototype used a simulated timed response in the mock interview screen. That demonstrates a UI flow, not a connected AI service.
- No accessible repository, backend, deployed interview app, test suite, or production configuration was found in the current workspace. GitHub lookup for `habbkad/ai-interview` returned not found.

These points are evidence-limited. Confirm them against the current source before treating this document as a code audit.

## Current readiness verdict

**Prototype; not production-ready or production-verified.** The interface can communicate the product idea, but the available evidence does not establish real AI behavior, secure user data handling, reliable session persistence, operational monitoring, or tested deployment.

## Product requirements

### P0: usable interview practice

- Let a candidate select a role, seniority, interview type, and session length.
- Explain whether the session uses text, microphone, or camera before capture begins; make recording optional where possible and obtain explicit consent before recording.
- Provide a question flow with clear progress, pause/resume, retry, and end-session actions.
- Accept typed answers. If speech input is offered, provide permission handling, recording state, transcript correction, and a typed fallback.
- Clearly label generated feedback as coaching, show evidence from the candidate's answer, and avoid presenting scores as hiring or employability judgments.
- Provide an accessible keyboard-operated UI, clear focus, screen-reader announcements for changing session state, and reduced-motion behavior.

### P0: truthful AI behavior

- Replace simulated timers and canned outputs with an explicit provider/service boundary.
- Validate model output against a schema; handle provider timeouts, rate limits, malformed output, and unavailable credentials with recoverable UI states.
- Ground feedback in the asked question and submitted answer. Do not invent candidate experience, facts, or citations.
- Explain when AI is being used and allow users to retry or continue without AI when possible.
- Never expose provider credentials in browser bundles. Invoke models only from a protected server boundary.

### P0: account and data safety

- Define what profile, answer, transcript, audio/video, and feedback data are collected, where they are stored, and when they are deleted.
- Minimize collection; do not retain raw audio/video by default. Give users a delete/export path for saved sessions.
- Protect authenticated routes and session ownership. Enforce authorization on the server, not only in the frontend.
- Use secure, HttpOnly, SameSite cookies or a vetted identity provider; protect state-changing requests against CSRF where cookie auth is used.
- Validate uploads by size, type, content, and malware scanning if resume uploads are introduced; store outside the web root and use short-lived access URLs.
- Keep secrets out of source control and logs; redact transcripts and personal data from telemetry.

### P1: dependable application behavior

- Persist sessions and results with migrations, ownership constraints, retention policy, and backup/restore procedures.
- Add request IDs, structured error handling, health/readiness endpoints, rate limits, abuse controls, and provider cost limits.
- Add loading, empty, offline, timeout, retry, and partial-result states throughout the interview and history flows.
- Support responsive layouts and current evergreen browsers; verify mobile keyboard, microphone permissions, and interrupted sessions.
- Add privacy notice, terms, support contact, and account deletion before public launch.

## Production acceptance checks

| Area | Acceptance evidence required |
| --- | --- |
| Functional | Candidate can start, pause, resume, finish, and revisit a session; refresh/reconnect behavior is defined. |
| AI integration | Contract tests cover valid, malformed, slow, rate-limited, and unavailable provider responses; browser bundle contains no secret. |
| Security | Authentication/authorization tests, input validation, dependency scan, secret scan, and upload abuse checks pass. |
| Privacy | Consent is recorded before capture; retention/deletion behavior is demonstrated; logs exclude sensitive answer content. |
| Accessibility | Keyboard-only flow, screen-reader status announcements, contrast, zoom/reflow, and reduced motion are manually checked. |
| Reliability | CI build and tests pass; production configuration is separated from development; health checks and rollback are documented. |
| Operations | Error and latency dashboards, provider usage/cost monitoring, alert ownership, and support process exist. |

## Test plan once source is available

1. Install from the lockfile and record the clean build, lint, type-check, and existing test results.
2. Walk every route and interview flow at desktop and mobile widths; test keyboard navigation and browser back/refresh.
3. Exercise session start, question navigation, answer save, pause/resume, finish, history, and delete.
4. Stub the AI provider for deterministic success, empty output, schema failure, timeout, 429, and 5xx cases.
5. Test denied microphone permission, unavailable device, recording stop/retry, transcription failure, and text fallback if audio is implemented.
6. Verify authorization boundaries, session ownership, data deletion, secret handling, and privacy-safe logs.
7. Run accessibility checks and manual screen-reader/keyboard review; resolve all critical and high findings before release.

## Work needed before a production claim

1. Restore or provide the interview assistant repository and identify its intended deployed URL.
2. Confirm which features are working versus mocked, including the AI provider and any speech/media capture.
3. Implement the P0 requirements above in the actual app and backend.
4. Add and run the test suite, security checks, and accessibility review against that source.
5. Deploy to a staging environment and validate the production configuration before launch.

Until those steps are completed, the portfolio should continue to label this project **Prototype** and should not imply that it is a production AI product.
