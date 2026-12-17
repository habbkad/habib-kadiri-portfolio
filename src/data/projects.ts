export type ProjectStatus = "Live" | "In progress" | "Pre-launch" | "Prototype" | "Completed" | "Delivered";

export type ProjectCategory = "Full-stack" | "AI features" | "Mobile" | "Client work" | "Frontend";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  /** "screenshot" = captured from the running app or its verified live deployment. */
  kind: "screenshot" | "illustration";
  orientation?: "landscape" | "portrait";
};

export type ProjectLink = { label: string; href: string; kind: "frontend" | "backend" | "source" | "live" };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  purpose: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  features: string[];
  contribution: string;
  frontend: string[];
  backend: string[];
  links: ProjectLink[];
  privateSource?: string;
  limitations?: string;
  images: ProjectImage[];
  /** Fallback drawing used only when no screenshot could be captured. */
  illustration?: "manga";
};

const shot = (slug: string, file: string) => `${import.meta.env.BASE_URL}projects/${slug}/${file}.webp`;

export const projects: Project[] = [
  {
    slug: "taskboard",
    title: "TaskBoard",
    summary: "A team task board where a creator invites collaborators with an expiring link or QR code.",
    purpose:
      "Small teams often coordinate work over chat. TaskBoard gives a creator one shared board and lets helpers join without a full sign-up.",
    categories: ["Full-stack"],
    status: "Pre-launch",
    features: [
      "Account registration and login with Argon2-hashed passwords and HttpOnly session cookies",
      "Workspaces with a five-column board: backlog, to do, in progress, blocked, done",
      "Task creation with priority, assignee and status changes",
      "Invitation links and QR codes that expire after 72 hours and can be revoked",
      "Guest join flow that issues a workspace-scoped session",
    ],
    contribution: "Designed and built the whole product: PostgreSQL schema and Alembic migrations, FastAPI REST endpoints, and the React + TypeScript interface.",
    frontend: ["React", "TypeScript", "Vite", "React Router", "qrcode.react"],
    backend: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL 16", "Docker Compose"],
    links: [{ label: "Source", href: "https://github.com/habbkad/task-board", kind: "source" }],
    limitations: "Pre-launch: email verification, password reset, rate limits and an automated regression suite are still open items in the project's readiness notes.",
    images: [
      { src: shot("taskboard", "board"), alt: "TaskBoard workspace with tasks spread across To do, In progress and Done columns", caption: "Shared board with priorities and status columns", kind: "screenshot" },
      { src: shot("taskboard", "invite"), alt: "Invite dialog showing a QR code, an expiring share link and a revoke option", caption: "Expiring invite link and QR code", kind: "screenshot" },
      { src: shot("taskboard", "new-task"), alt: "New task dialog with title, details and priority fields", caption: "Creating a task", kind: "screenshot" },
      { src: shot("taskboard", "join"), alt: "Guest join page asking for a display name", caption: "Guest join from an invite link", kind: "screenshot" },
      { src: shot("taskboard", "welcome"), alt: "TaskBoard welcome page with account and workspace sign-up form", caption: "Account and workspace sign-up", kind: "screenshot" },
    ],
  },
  {
    slug: "assignment-platform",
    title: "Student Assignment Platform",
    summary: "Separate student and tutor workspaces for courses, assignment submission, review and feedback.",
    purpose:
      "Built from bootcamp teaching experience: students submit work with links and snapshots, and tutors review it in one queue instead of across chat threads.",
    categories: ["Full-stack", "AI features"],
    status: "In progress",
    features: [
      "JWT authentication with separate student and tutor roles and route protection",
      "Course catalogue with modules, weekly content and video resources",
      "Assignment submission with GitHub and live-demo links plus image uploads",
      "Tutor dashboard, approval queue and resource upload",
      "Submission pre-check, feedback drafts and an assignment coach via the OpenAI Responses API, with a rule-based fallback when no API key is set",
    ],
    contribution: "Built the React + TypeScript frontend and the Express/MongoDB API, including role-based access, file uploads, demo data seeding and the AI service layer.",
    frontend: ["React", "TypeScript", "Chakra UI", "Redux Toolkit", "React Router"],
    backend: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "OpenAI API"],
    links: [
      { label: "Frontend repo", href: "https://github.com/habbkad/assignment_submition_platform", kind: "frontend" },
      { label: "Backend repo", href: "https://github.com/habbkad/Student-Assignment-Submition-Platform", kind: "backend" },
    ],
    limitations: "Screens were captured with seeded demo accounts and the rule-based fallback (no OpenAI key), so they show the interface, not model output.",
    images: [
      { src: shot("assignment-platform", "student-dashboard"), alt: "Student dashboard with enrolled courses, review status and recent submissions", caption: "Student dashboard", kind: "screenshot" },
      { src: shot("assignment-platform", "student-submit"), alt: "Submission form with assignment fields, readiness panel and assignment coach", caption: "Submission form with readiness check", kind: "screenshot" },
      { src: shot("assignment-platform", "student-assignments"), alt: "Assignment history with submitted, reviewed and missed work", caption: "Submission history", kind: "screenshot" },
      { src: shot("assignment-platform", "student-resources"), alt: "Course catalogue showing subscribed courses and progress", caption: "Courses and learning resources", kind: "screenshot" },
      { src: shot("assignment-platform", "tutor-dashboard"), alt: "Tutor dashboard with course, module and review counts", caption: "Tutor dashboard", kind: "screenshot" },
      { src: shot("assignment-platform", "tutor-upload"), alt: "Tutor form for publishing course resources", caption: "Tutor resource upload", kind: "screenshot" },
    ],
  },
  {
    slug: "book-reader",
    title: "Book Reader",
    summary: "An Expo reading app that imports EPUB and text files and reads them aloud sentence by sentence.",
    purpose: "A reader for people who like to switch between reading and listening, with on-device text-to-speech that follows the text.",
    categories: ["Mobile"],
    status: "In progress",
    features: [
      "Import TXT, Markdown and EPUB files (EPUB read in spine order), or paste text",
      "Sentence-level text-to-speech with highlighting, voice and speed settings, and a sleep timer",
      "Chapter contents drawer, paragraph bookmarks and in-book search",
      "Reader themes, font size, font family and line spacing",
      "Bundled public-domain sample books",
    ],
    contribution: "Built the app end to end: file parsing, the speech service and playback controls, reading-progress persistence and the reader interface.",
    frontend: ["React Native", "Expo", "TypeScript", "expo-speech", "expo-document-picker", "AsyncStorage"],
    backend: ["No backend: files and progress stay on the device"],
    links: [],
    privateSource: "Source not yet published",
    limitations: "Phase 1 of the roadmap is still in progress. Screens come from the Expo web export at a phone viewport.",
    images: [
      { src: shot("book-reader", "library"), alt: "Book library listing sample books with reading progress", caption: "Library and reading progress", kind: "screenshot", orientation: "portrait" },
      { src: shot("book-reader", "reader-playing"), alt: "Reader highlighting the sentence currently being read aloud, with playback controls", caption: "Read-aloud with sentence highlighting", kind: "screenshot", orientation: "portrait" },
      { src: shot("book-reader", "contents"), alt: "Table of contents drawer over the reader", caption: "Chapter contents", kind: "screenshot", orientation: "portrait" },
      { src: shot("book-reader", "settings"), alt: "Reader customisation panel with themes, font size and spacing", caption: "Reader settings", kind: "screenshot", orientation: "portrait" },
    ],
  },
  {
    slug: "recipe-rendezvous",
    title: "Recipe Rendezvous",
    summary: "A recipe finder that sends ingredients and preferences to an OpenAI-backed Node.js API.",
    purpose: "Helps someone decide what to cook from the ingredients they already have, filtered by meal type, cuisine, time and diet.",
    categories: ["AI features", "Full-stack"],
    status: "Prototype",
    features: [
      "Ingredient, meal type, cuisine, difficulty, servings, cooking time and dietary filters",
      "Express API that builds the prompt and calls the OpenAI chat API",
      "Joi input validation, rate limiting and Winston request logging on the API",
      "Favourites and recipe detail pages in the React interface",
    ],
    contribution: "Built the Express recipe-generation API and the React interface.",
    frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    backend: ["Node.js", "Express", "OpenAI API", "Joi", "Winston"],
    links: [
      { label: "Live site", href: "https://recipe-rendezvous-kitchen-creator-9.vercel.app/", kind: "live" },
      { label: "Backend repo", href: "https://github.com/habbkad/recipe-gen-api", kind: "backend" },
    ],
    privateSource: "Frontend source private",
    limitations: "The deployed frontend still points at a local API address, so recipe generation does not work on the live site. The screenshots show the interface only.",
    images: [
      { src: shot("recipe-rendezvous", "finder"), alt: "Recipe finder form with ingredient and preference fields", caption: "Recipe finder (live site)", kind: "screenshot" },
      { src: shot("recipe-rendezvous", "about"), alt: "About page describing the recipe assistant", caption: "About page (live site)", kind: "screenshot" },
    ],
  },
  {
    slug: "ai-interview",
    title: "AI Interview Assistant",
    summary: "A frontend prototype for interview practice and a live-interview coaching workspace.",
    purpose: "Explores how a candidate could rehearse answers and get suggestions during an interview.",
    categories: ["AI features", "Frontend"],
    status: "Prototype",
    features: [
      "Mock interview setup with format, timing and feedback guidance",
      "Live interview layout with transcript and suggested-response panels",
      "Profile preferences for role, industry and response style",
      "Light and dark themes",
    ],
    contribution: "Designed and built the React + TypeScript interface and the mock session flow.",
    frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    backend: ["Not built: responses are simulated in the browser"],
    links: [],
    privateSource: "Source private",
    limitations: "No AI service is connected. Answers and suggestions in the prototype are simulated.",
    images: [
      { src: shot("ai-interview", "mock-interview"), alt: "Mock interview setup screen describing format, timing and feedback", caption: "Mock interview setup", kind: "screenshot" },
      { src: shot("ai-interview", "live-interview"), alt: "Live interview mode with transcript and suggested response panels", caption: "Live interview workspace", kind: "screenshot" },
      { src: shot("ai-interview", "profile"), alt: "Profile form for role, industry and response style", caption: "Profile preferences", kind: "screenshot" },
    ],
  },
  {
    slug: "rewindbar",
    title: "Rewindbar",
    summary: "Freelance build of a medical spa website with treatment pages and online booking.",
    purpose: "Helped a medical cosmetics clinic present its treatments and turn visitors into consultations and bookings.",
    categories: ["Client work"],
    status: "Delivered",
    features: [
      "Treatment, pricing, FAQ and campaign landing pages",
      "Booking flow integrated with the Boulevard GraphQL API (locations, carts, bookable services)",
      "Firebase hosting and Cloud Functions",
      "Membership system with frontend and backend API integration (per CV)",
    ],
    contribution: "Refactored the frontend into reusable components and built features from business requirements; reduced delivery time by 15%.",
    frontend: ["React", "Gatsby", "Bulma", "Sass", "React Hook Form", "Zustand"],
    backend: ["Firebase", "Cloud Functions", "GraphQL (Apollo Client)", "Boulevard API"],
    links: [],
    privateSource: "Client code private",
    limitations: "rewind-bar.com has since been rebuilt on a different stack, so these screens come from a local build of the original Gatsby source (June 2024) with booking and analytics requests blocked.",
    images: [
      { src: shot("rewindbar", "home"), alt: "Rewindbar home page with booking call to action and treatment introduction", caption: "Home page (local build of original source)", kind: "screenshot" },
      { src: shot("rewindbar", "services"), alt: "Services overview page describing affordable skin treatments", caption: "Services overview", kind: "screenshot" },
      { src: shot("rewindbar", "pricing"), alt: "Pricing page introducing transparent treatment prices", caption: "Pricing page", kind: "screenshot" },
      { src: shot("rewindbar", "treatment"), alt: "Laser hair removal treatment landing page with booking button", caption: "Treatment landing page", kind: "screenshot" },
      { src: shot("rewindbar", "faq"), alt: "Frequently asked questions accordion", caption: "FAQ", kind: "screenshot" },
    ],
  },
  {
    slug: "med-hat",
    title: "Med-Hat Support Care",
    summary: "A responsive website for a home-care provider, presenting services and contact routes.",
    purpose: "Gives families looking for care a clear overview of services and a simple way to get in touch.",
    categories: ["Client work", "Frontend"],
    status: "Live",
    features: [
      "Home, About, Services and Contact pages with client-side routing",
      "Services catalogue and care-category overview",
      "Contact form layout and responsive navigation",
    ],
    contribution: "Built the React website with Chakra UI. User engagement rose 30% in the first quarter (as reported on the CV).",
    frontend: ["React", "Chakra UI", "React Router", "Framer Motion"],
    backend: ["Static site"],
    links: [{ label: "Live site", href: "https://medhat-supports-care.vercel.app/", kind: "live" }],
    privateSource: "Client code private",
    images: [
      { src: shot("med-hat", "home"), alt: "Med-Hat home page hero introducing quality care services", caption: "Home page (live site)", kind: "screenshot" },
      { src: shot("med-hat", "services"), alt: "Services page listing personal care offerings", caption: "Services (live site)", kind: "screenshot" },
      { src: shot("med-hat", "contact"), alt: "Contact page with a message form", caption: "Contact (live site)", kind: "screenshot" },
    ],
  },
  {
    slug: "pokemon-library",
    title: "Pokémon Library",
    summary: "A searchable Pokédex with sorting, filtering and detailed stat pages backed by PokeAPI.",
    purpose: "A practice ground for server-state caching and typed data fetching in React.",
    categories: ["Frontend"],
    status: "Completed",
    features: [
      "Catalogue with name and number search, A–Z filters and sorting",
      "Detail pages with types, measurements, base stats and abilities",
      "Server-state caching with TanStack Query and shared UI state in Zustand",
      "Small Express API that serves a local JSON data set",
    ],
    contribution: "Built the React + TypeScript frontend and the Express data API.",
    frontend: ["React", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "React Router"],
    backend: ["Node.js", "Express"],
    links: [
      { label: "Frontend repo", href: "https://github.com/habbkad/pokemon_library", kind: "frontend" },
      { label: "Backend repo", href: "https://github.com/habbkad/pokimon_library_backend", kind: "backend" },
    ],
    images: [
      { src: shot("pokemon-library", "catalogue"), alt: "Pokémon catalogue grid with search field and alphabet filters", caption: "Catalogue", kind: "screenshot" },
      { src: shot("pokemon-library", "search"), alt: "Search results showing Pikachu", caption: "Search", kind: "screenshot" },
      { src: shot("pokemon-library", "details"), alt: "Charizard detail page with types, height, weight and base stats", caption: "Detail page", kind: "screenshot" },
    ],
  },
  {
    slug: "manga-reader",
    title: "Manga Reader",
    summary: "A React Native manga reader for browsing, searching, bookmarking and reading chapters from MangaDex.",
    purpose: "A mobile reading app built to practise navigation, persisted state and image-heavy screens.",
    categories: ["Mobile"],
    status: "Completed",
    features: [
      "Home, Search, Library and Notifications tabs with stack navigation to details and chapters",
      "Bookmarks and reading progress persisted with Redux and redux-persist",
      "Chapter image reader backed by the MangaDex API",
      "Express proxy with latest, genres, search and chapter-image endpoints",
    ],
    contribution: "Built the React Native app and the Express proxy API.",
    frontend: ["React Native", "Redux", "redux-persist", "React Navigation", "Axios"],
    backend: ["Node.js", "Express", "MangaDex API"],
    links: [
      { label: "App repo", href: "https://github.com/habbkad/MangaApp", kind: "frontend" },
      { label: "Backend repo", href: "https://github.com/habbkad/MangaApp-Backend", kind: "backend" },
    ],
    limitations: "No screenshots: this bare React Native 0.68 app needs an iOS or Android build environment that wasn't available. The picture is an illustration, not a capture.",
    images: [],
    illustration: "manga",
  },
  {
    slug: "space-tourism",
    title: "Space Tourism",
    summary: "A responsive multi-page site with destination, crew and technology tabs.",
    purpose: "A front-end build focused on layout, responsive images and tabbed content.",
    categories: ["Frontend"],
    status: "Live",
    features: ["Home, Destination, Crew and Technology pages", "Tabbed destination, crew and technology content", "Responsive layouts from mobile to desktop"],
    contribution: "Built the React interface and component system.",
    frontend: ["React", "Chakra UI", "Redux Toolkit", "React Router"],
    backend: ["Static site"],
    links: [
      { label: "Source", href: "https://github.com/habbkad/space_app", kind: "source" },
      { label: "Live site", href: "https://space-app-nine.vercel.app", kind: "live" },
    ],
    images: [
      { src: shot("space-tourism", "home"), alt: "Space Tourism home page with an Explore button over Earth", caption: "Home (live site)", kind: "screenshot" },
      { src: shot("space-tourism", "destination"), alt: "Destination page showing the Moon with distance and travel time", caption: "Destination (live site)", kind: "screenshot" },
      { src: shot("space-tourism", "crew"), alt: "Crew page profiling a commander", caption: "Crew (live site)", kind: "screenshot" },
      { src: shot("space-tourism", "technology"), alt: "Technology page describing a launch vehicle", caption: "Technology (live site)", kind: "screenshot" },
    ],
  },
  {
    slug: "tip-calculator",
    title: "Tip Calculator",
    summary: "A bill-splitting tool that shows tip and total per person.",
    purpose: "A small utility focused on input validation and immediate feedback.",
    categories: ["Frontend"],
    status: "Live",
    features: ["Preset and custom tip percentages", "Per-person tip and total", "Validation for zero people and reset"],
    contribution: "Built the React interface with Redux Toolkit state.",
    frontend: ["React", "Redux Toolkit", "React Bootstrap"],
    backend: ["Static site"],
    links: [
      { label: "Source", href: "https://github.com/habbkad/tip_calculator", kind: "source" },
      { label: "Live site", href: "https://tip-calculator-mocha-chi.vercel.app/", kind: "live" },
    ],
    images: [{ src: shot("tip-calculator", "calculator"), alt: "Tip calculator with bill, tip percentage and number of people inputs", caption: "Calculator (live site)", kind: "screenshot" }],
  },
];

export const projectFilters = ["All work", "Full-stack", "AI features", "Mobile", "Client work", "Frontend"] as const;
export type ProjectFilter = (typeof projectFilters)[number];
