# Portfolio and CV refresh prompt

Copy and use this prompt in a coding agent opened at the portfolio repository root.

---

You are updating Habib Kadiri's developer portfolio in this repository. Work directly in the existing project. Inspect the repository, its current portfolio content, the resume PDF, and the project source repositories before changing the site. Build a recruiter-focused portfolio that presents verified work clearly, uses real project screenshots, and keeps the existing portfolio's purpose and useful content.

## Main goal

Present Habib as a Berlin-based full-stack developer who can own product work from data models and APIs through frontend interfaces, tests, and delivery. Make it easy for recruiters and engineering leads to understand his experience, skills, strongest projects, contribution, and contact details within a quick scan.

## Start with an evidence-based audit

1. Read the repo instructions (`AGENTS.md`, applicable skill files, README, package scripts, existing routes and components) before editing. Use the existing `frontend-design` skill in `.agents/skills/frontend-design` if it is available; don't reinstall it.
2. Read and extract `public/cv.pdf`. Search the workspace for an editable resume source before deciding how to update the CV. Treat the resume as source material, while checking dates and project claims against the repository and current site.
3. Inventory all projects currently listed in `src/components/ProjectsSection.tsx` and retain them unless source evidence proves a listing is inaccurate or the user requests its removal. At minimum, inspect:
   - TaskBoard (`habbkad/task-board`)
   - Student Assignment Platform frontend (`habbkad/assignment_submition_platform`) and backend (`habbkad/Student-Assignment-Submition-Platform`)
   - Recipe Rendezvous and its API (`habbkad/recipe-gen-api`)
   - Deutsch Phrase Trainer (`habbkad/deutsch-phrase-trainer`)
   - AI Interview Assistant (listed as private/prototype; locate its repository or deployment if available)
   - Manga Reader (`habbkad/MangaApp`) and backend (`habbkad/MangaApp-Backend`)
   - Pokémon Library (`habbkad/pokemon_library`) and backend (`habbkad/pokimon_library_backend`)
   - Space Tourism (`habbkad/space_app`)
   - Rewindbar (private client work; live site `https://rewind-bar.com/`)
   - Med-Hat Support Care (private; live site `https://medhat-supports-care.vercel.app/`)
   - Tip Calculator (`habbkad/tip_calculator`)
4. For each project, record what runs, its frontend and backend entry points, setup commands, required environment variables, current completion state, real technologies, live URL, and any access blockers. Prefer local clones already on disk; otherwise use the connected GitHub account or an authorized browser session. Do not expose secrets, enter credentials in unknown apps, or send messages.
5. If a repository is private or unavailable, note the limitation and keep its status conservative. Never turn a concept, prototype, mock response, or unfinished app into a claimed production product.

## Run and capture real project screens

1. Run each accessible project using its documented setup. Inspect package scripts and environment examples first. Do not invent API keys or edit production data. If a service cannot start because dependencies, credentials, or access are missing, record that and use an accessible live site only when it is clearly the same project.
2. Capture authentic screenshots from the running app or its verified live site. Capture enough different screens to explain the main user flow (for example: home/dashboard, core task or feature, detail/result screen). For mobile apps, use a simulator or an available responsive/emulator view and capture the primary screen flow.
3. Save project-owned screenshots under a clear path such as `public/projects/<project-slug>/`. Use descriptive filenames, consistent viewport dimensions, optimized web formats where supported, and meaningful alt text. Keep screenshots free of real personal data, tokens, private customer information, or production records. Use seeded/demo data.
4. Do not use stock images as project screenshots. Do not label an invented mockup, wireframe, or generated image as a screenshot. If a project cannot be run, use a clearly labeled illustration or a documented repository image and state the limitation in its detail view.
5. Create a screenshot inventory (project, screen, source app, viewport, and whether it is an authentic screenshot or illustration) so every image can be traced to evidence.

## Update the portfolio experience

1. Keep the existing identity and contact paths: Habib Kadiri, Berlin, downloadable CV, email, GitHub, LinkedIn, professional history, education, skills, and the selected project work. Preserve the existing horizontal project carousel and its detail dialog, improving them where useful rather than replacing them with a long unstructured project list.
2. Make the first screen immediately communicate full-stack scope, current fintech experience, Berlin location, and a clear CV/contact action. Keep typography, contrast, whitespace, and responsive behavior polished and distinctive.
3. In the carousel, use authentic project screenshots as card covers where available. A project card should open a keyboard-accessible detail view with a multi-image gallery, product purpose, verified features, Habib's specific contribution, frontend/backend stack, completion status, and source/live links. Add previous/next controls, touch-friendly targets, visible focus, and clear image captions.
4. Organize projects so the strongest relevant work (fintech, TaskBoard, Assignment Platform, and verified AI/product work) is easy to find. Keep category filters and make their selected state and result count accessible. Do not hide current projects without a factual reason.
5. Clearly label states such as `Live`, `In progress`, `Pre-launch`, `Prototype`, and `Proposal`. Ensure every project card has the correct links, including both frontend and backend repositories where applicable. Mark private source honestly.
6. Highlight skills only when supported by the resume or project source. Group frontend, backend, databases, testing, delivery/tools, security, and collaboration skills in readable categories; avoid a wall of badges.
7. Preserve strong quantified CV evidence where supported: 5 years of software work; 400+ engineers trained and 90% moving into tech roles; 25% engagement increase; 15% lower delivery time; the 12-week Node.js curriculum and +15% proficiency; reporting framework; fintech payment integrations; tests, access controls, and GDPR safeguards. Attribute each metric to the correct role and do not imply that a team result was solely Habib's if the resume doesn't say that.
8. Reconcile the CV's `AI language-learning app` entry with `Deutsch Phrases`. Inspect its source. If the code proves a built React Native/Expo AI app, accurately show that implementation and its AI provider. If the repository is only a proposal, keep it labeled as a concept and do not claim React Native, Expo, OpenAI, or Gemini as completed work. If evidence conflicts, flag the exact conflict rather than silently inventing a resolution.
9. Keep accessibility and reliability in the implementation: semantic landmarks and headings, keyboard operation, dialog focus management, reduced motion, appropriate alt text, responsive reflow and zoom, optimized lazy-loaded images, descriptive page metadata, and working deep links.

## Refresh the downloadable CV

1. Update the CV from verified current resume content and repo evidence, keeping dates, company names, degree names, contact details, and metrics accurate. Do not fabricate accomplishments or change the substance to fit a job ad.
2. Improve the CV for recruiter scanning and ATS parsing: one clear column, standard section names, selectable text, consistent date format, concise accomplishment bullets, relevant technical keywords, and no decorative layout that breaks text extraction.
3. Prefer updating the existing editable resume source. If none exists, create a maintainable source document in the repo and export the finished PDF to `public/cv.pdf`, preserving the site's current download URL. Keep a stable descriptive filename and update README instructions if needed.
4. Render every PDF page and inspect the visual layout. Extract its text to confirm the content is selectable, in the intended order, and free from clipping or garbled characters. Check that the website and PDF say the same thing about dates, metrics, current role, and project status.

## Verification and delivery

1. Run the existing build, lint, type-check, and relevant project checks defined by the repository. Add focused tests for new carousel/dialog behavior if the project already has a test setup; don't add a large framework solely for this refresh.
2. Run the portfolio locally and verify desktop and phone layouts, carousel drag/arrows, category filters, project detail dialogs and image navigation, all outbound links, CV download, keyboard navigation, and reduced-motion behavior. Check for broken images and browser console errors.
3. Report what changed, which apps were successfully run, which screenshots are genuine, which projects remained blocked, and the build/test results. Link the screenshot inventory and any updated resume source. Leave deployment/publishing to explicit user authorization.

Begin by auditing the repo and resume. Then implement the complete refresh, run the checks, and report factual blockers without stopping work that can proceed independently.

---
