# Project screenshot inventory

Every image in `public/projects/` is listed here with where it came from. Captured 17 December 2026 with headless Chrome (puppeteer-core) and saved as WebP (quality 82).

**Viewports:** desktop captures are 1440 × 900 at 1x. Phone captures are 390 × 844 CSS px at 2x (780 × 1688 files).

**Data:** all captures use demo or seeded data, public sample content, or public marketing pages. No real customer records, tokens or personal data appear. Throwaway test accounts and invite links came from scratch databases that were deleted after capture.

| Project | File | Screen | Source | Type |
|---|---|---|---|---|
| TaskBoard | `taskboard/board.webp` | Board with tasks across columns | Local run: FastAPI + Vite, scratch PostgreSQL 14, new demo account | Screenshot |
| TaskBoard | `taskboard/invite.webp` | Invite dialog with QR code | Same local run | Screenshot |
| TaskBoard | `taskboard/new-task.webp` | New task dialog | Same local run | Screenshot |
| TaskBoard | `taskboard/join.webp` | Guest join page | Same local run, second browser context | Screenshot |
| TaskBoard | `taskboard/welcome.webp` | Sign-up page | Same local run | Screenshot |
| Student Assignment Platform | `assignment-platform/student-dashboard.webp` | Student dashboard | Local run: Express API (Node 22) + CRA frontend, MongoDB 7 in Docker, repo demo seed (student1) | Screenshot |
| Student Assignment Platform | `assignment-platform/student-submit.webp` | Submission form | Same local run, no OpenAI key (rule-based fallback) | Screenshot |
| Student Assignment Platform | `assignment-platform/student-assignments.webp` | Submission history | Same local run | Screenshot |
| Student Assignment Platform | `assignment-platform/student-resources.webp` | Course catalogue | Same local run | Screenshot |
| Student Assignment Platform | `assignment-platform/tutor-dashboard.webp` | Tutor dashboard | Same local run (tutor1 demo account) | Screenshot |
| Student Assignment Platform | `assignment-platform/tutor-upload.webp` | Resource upload | Same local run | Screenshot |
| Book Reader | `book-reader/library.webp` | Library | `expo export --platform web` of current local source, phone viewport | Screenshot |
| Book Reader | `book-reader/reader-playing.webp` | Read-aloud with highlight | Same export, bundled public-domain sample | Screenshot |
| Book Reader | `book-reader/contents.webp` | Contents drawer | Same export | Screenshot |
| Book Reader | `book-reader/settings.webp` | Reader settings | Same export | Screenshot |
| Recipe Rendezvous | `recipe-rendezvous/finder.webp` | Recipe finder form | Live site recipe-rendezvous-kitchen-creator-9.vercel.app | Screenshot (UI only; generation unavailable on live site) |
| Recipe Rendezvous | `recipe-rendezvous/about.webp` | About page | Live site, reached through in-app navigation | Screenshot |
| AI Interview Assistant | `ai-interview/mock-interview.webp` | Mock interview setup | Local Vite build of private repo `ai-interview` | Screenshot (prototype, simulated responses) |
| AI Interview Assistant | `ai-interview/live-interview.webp` | Live interview workspace | Same build | Screenshot |
| AI Interview Assistant | `ai-interview/profile.webp` | Profile preferences | Same build | Screenshot |
| Rewindbar | `rewindbar/home.webp` | Home | Local `gatsby build` of private repo `rewindbar-website` (last commit June 2024). Requests outside localhost and Google Fonts were blocked. | Screenshot |
| Rewindbar | `rewindbar/services.webp` | Services overview | Same build | Screenshot |
| Rewindbar | `rewindbar/pricing.webp` | Pricing | Same build | Screenshot |
| Rewindbar | `rewindbar/treatment.webp` | Treatment landing page | Same build | Screenshot |
| Rewindbar | `rewindbar/faq.webp` | FAQ | Same build | Screenshot |
| Med-Hat Support Care | `med-hat/home.webp` | Home | Live site medhat-supports-care.vercel.app (CRA build, matches private repo) | Screenshot |
| Med-Hat Support Care | `med-hat/services.webp` | Services | Live site | Screenshot |
| Med-Hat Support Care | `med-hat/contact.webp` | Contact | Live site | Screenshot |
| Pokémon Library | `pokemon-library/catalogue.webp` | Catalogue grid | Fresh CRA build of current source against PokeAPI | Screenshot |
| Pokémon Library | `pokemon-library/search.webp` | Search result | Same build | Screenshot |
| Pokémon Library | `pokemon-library/details.webp` | Detail page | Same build | Screenshot |
| Space Tourism | `space-tourism/home.webp` | Home | Live site space-app-nine.vercel.app (homepage of public repo) | Screenshot |
| Space Tourism | `space-tourism/destination.webp` | Destination | Live site | Screenshot |
| Space Tourism | `space-tourism/crew.webp` | Crew | Live site | Screenshot |
| Space Tourism | `space-tourism/technology.webp` | Technology | Live site | Screenshot |
| Tip Calculator | `tip-calculator/calculator.webp` | Calculator with example bill | Live site tip-calculator-mocha-chi.vercel.app | Screenshot |
| Manga Reader | — | Card and dialog drawing | Drawn in code (`WorkflowPreview`) | Illustration, labeled as such |

## Not captured

- **Manga Reader**: a bare React Native 0.68 app. This machine has no Xcode simulator or Android SDK, so the portfolio shows a labeled illustration.
- **Rewindbar booking flow**: it calls the client's production Boulevard and Firebase services, so it was deliberately not run.
- **Recipe generation**: the API needs an OpenAI key, and the deployed frontend calls `http://localhost:4000`.
- **Assignment Platform tutor review queue**: it was empty with the seeded data. The seeded pending submissions are not scoped to the demo tutor's courses.
