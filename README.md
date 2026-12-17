# Habib Kadiri — Portfolio

A responsive portfolio for Habib Kadiri, a Berlin-based full-stack developer. The site presents selected applications, technical skills, professional experience, education, and contact details.

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Build and check

```sh
npm run build
npm run lint
```

## Project screenshots

Project data lives in `src/data/projects.ts`. Screenshots are WebP files in `public/projects/<project-slug>/`. Each one is traced to its source in [docs/screenshot-inventory.md](docs/screenshot-inventory.md). Only use captures of the running app or its verified live deployment, and label anything else as an illustration.

Project dialogs can be linked directly, for example `#projects/taskboard`.

## CV

The CV source is `resume/cv.html`, a single-column, ATS-friendly layout. After editing it, export the PDF that the site serves:

```sh
npm run cv
```

This prints `public/cv.pdf` with headless Chrome. Set `CHROME_PATH` if Chrome is not in the default macOS or Linux location.

## Deploy

The project is configured for GitHub Pages at `https://habbkad.github.io/habib-kadiri-portfolio`. Build the production site with `npm run build`; `npm run deploy` publishes the `dist` directory.

## Stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, and Lucide icons.
