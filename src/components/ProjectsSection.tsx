import { KeyboardEvent, PointerEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, LockKeyhole } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Project, ProjectFilter, ProjectImage, ProjectStatus, projectFilters, projects } from "@/data/projects";

const HASH_PREFIX = "#projects/";

const statusClass: Record<ProjectStatus, string> = {
  Live: "is-live",
  "In progress": "is-progress",
  "Pre-launch": "is-prelaunch",
  Prototype: "is-prototype",
  Completed: "is-completed",
  Delivered: "is-completed",
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const imageSize = (image: ProjectImage) => (image.orientation === "portrait" ? { width: 780, height: 1688 } : { width: 1440, height: 900 });

const projectFromHash = () => {
  if (!window.location.hash.startsWith(HASH_PREFIX)) return null;
  const slug = decodeURIComponent(window.location.hash.slice(HASH_PREFIX.length));
  return projects.find((project) => project.slug === slug) ?? null;
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`case-study__status ${statusClass[status]}`}>{status}</span>;
}

function ProjectCover({ project }: { project: Project }) {
  const cover = project.images[0];
  return (
    <div className={`case-study__visual ${cover?.orientation === "portrait" ? "is-portrait" : ""}`}>
      {cover
        ? <img src={cover.src} alt="" loading="lazy" decoding="async" {...imageSize(cover)} />
        : <WorkflowPreview kind={project.illustration ?? "manga"} />}
      <StatusBadge status={project.status} />
      {!cover && <span className="case-study__type">Illustration</span>}
    </div>
  );
}

function WorkflowPreview({ kind }: { kind: NonNullable<Project["illustration"]> }) {
  return (
    <div className="workflow-preview workflow-preview--manga" aria-hidden="true">
      <div className="preview-manga-phone"><div className="preview-phone-notch" /><div className="preview-manga-header"><b>Discover</b><span>⌕</span></div><div className="preview-manga-feature"><span>EDITOR'S PICK</span><strong>THE LAST<br />ORBIT</strong><i>Continue reading</i></div><div className="preview-manga-row"><b>Latest chapters</b><span>View all</span></div><div className="preview-manga-list"><span>01</span><b>Blue Horizon</b><i>Chapter 24 · 2h ago</i></div><div className="preview-manga-list"><span>02</span><b>Quiet City</b><i>Chapter 18 · Yesterday</i></div><div className="preview-manga-tabs">HOME · SEARCH · SAVED · PROFILE</div></div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.kind === "live" ? <ExternalLink aria-hidden="true" /> : <Github aria-hidden="true" />}
          {link.label}
          <span className="sr-only"> for {project.title} (opens in a new tab)</span>
        </a>
      ))}
      {project.privateSource && <span className="project-private"><LockKeyhole aria-hidden="true" /> {project.privateSource}</span>}
    </div>
  );
}

function ProjectGallery({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const images = project.images;

  if (images.length === 0) {
    return (
      <div className="project-detail-media-column">
        <figure>
          <div className="project-detail-media"><WorkflowPreview kind={project.illustration ?? "manga"} /></div>
          <figcaption className="project-detail-image-caption">
            <span>Illustration, not a screenshot</span>
          </figcaption>
        </figure>
      </div>
    );
  }

  const show = (index: number) => setActive((index + images.length) % images.length);
  const current = images[active];
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); show(active + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); show(active - 1); }
  };

  return (
    <div className="project-detail-media-column" role="region" aria-roledescription="carousel" aria-label={`${project.title} screenshots`} onKeyDown={onKeyDown}>
      <figure>
        <div className={`project-detail-media ${current.orientation === "portrait" ? "is-portrait" : ""}`}>
          <img key={current.src} src={current.src} alt={current.alt} decoding="async" {...imageSize(current)} />
        </div>
        <figcaption className="project-detail-image-caption">
          <span>{current.caption}</span>
          <span>{active + 1} / {images.length}</span>
        </figcaption>
      </figure>

      {images.length > 1 && (
        <>
          <div className="project-detail-gallery-controls">
            <button type="button" aria-label="Previous screenshot" onClick={() => show(active - 1)}><ArrowLeft aria-hidden="true" /></button>
            <span aria-live="polite">Screenshot {active + 1} of {images.length}</span>
            <button type="button" aria-label="Next screenshot" onClick={() => show(active + 1)}><ArrowRight aria-hidden="true" /></button>
          </div>
          <div className="project-detail-thumbnails" role="group" aria-label="Choose a screenshot">
            {images.map((image, index) => (
              <button key={image.src} type="button" aria-pressed={active === index} aria-label={`Show screenshot ${index + 1}: ${image.caption}`} onClick={() => show(index)}>
                <span className={`project-detail-thumbnail-art ${image.orientation === "portrait" ? "is-portrait" : ""}`}><img src={image.src} alt="" loading="lazy" decoding="async" /></span>
              </button>
            ))}
          </div>
        </>
      )}
      <p className="project-detail-note">Real screenshots{images.length > 1 ? " · use the arrow keys to browse" : ""}</p>
    </div>
  );
}

function ProjectDetailsDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="project-detail-dialog max-w-6xl">
        <div className="project-detail-layout">
          <ProjectGallery project={project} />

          <div className="project-detail-copy">
            <p className="project-detail-meta"><StatusBadge status={project.status} /> {project.categories.join(", ")}</p>
            <DialogHeader className="text-left">
              <DialogTitle className="text-2xl font-bold tracking-tight sm:text-3xl">{project.title}</DialogTitle>
              <DialogDescription className="mt-2 text-base leading-7">{project.summary}</DialogDescription>
            </DialogHeader>
            <section className="project-detail-block">
              <h3>Why it exists</h3>
              <p>{project.purpose}</p>
            </section>
            <section className="project-detail-block">
              <h3>What it does</h3>
              <ul className="project-detail-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </section>
            <section className="project-detail-block">
              <h3>My contribution</h3>
              <p>{project.contribution}</p>
            </section>
            <section className="project-detail-block project-detail-stack">
              <div>
                <h3>Frontend</h3>
                <p>{project.frontend.join(", ")}</p>
              </div>
              <div>
                <h3>Backend</h3>
                <p>{project.backend.join(", ")}</p>
              </div>
            </section>
            {project.limitations && (
              <section className="project-detail-block project-detail-limitations">
                <h3>Current state</h3>
                <p>{project.limitations}</p>
              </section>
            )}
            <ProjectLinks project={project} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const ProjectsSection = () => {
  const [filter, setFilter] = useState<ProjectFilter>("All work");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const returnFocusTo = useRef<HTMLElement | null>(null);

  const visibleProjects = useMemo(
    () => (filter === "All work" ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  );
  const countFor = (item: ProjectFilter) => (item === "All work" ? projects.length : projects.filter((project) => project.categories.includes(item)).length);

  useEffect(() => {
    const syncFromHash = () => {
      const project = projectFromHash();
      setSelectedProject(project);
      if (project) document.getElementById("projects")?.scrollIntoView();
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const openProject = (project: Project) => {
    if (drag.current.moved) return;
    returnFocusTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    window.history.pushState(null, "", `${HASH_PREFIX}${project.slug}`);
    setSelectedProject(project);
  };

  const closeProject = useCallback(() => {
    if (window.location.hash.startsWith(HASH_PREFIX)) window.history.replaceState(null, "", "#projects");
    setSelectedProject(null);
    const target = returnFocusTo.current;
    if (target) window.requestAnimationFrame(() => target.focus());
  }, []);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>(".case-study");
    const distance = card ? card.offsetWidth + 24 : carousel.clientWidth * 0.85;
    carousel.scrollBy({ left: direction * distance, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !carouselRef.current) return;
    drag.current = { active: true, startX: event.clientX, startScroll: carouselRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;
    if (!drag.current.active || !carousel) return;
    const delta = event.clientX - drag.current.startX;
    if (Math.abs(delta) > 6) {
      drag.current.moved = true;
      carousel.classList.add("is-dragging");
    }
    carousel.scrollLeft = drag.current.startScroll - delta;
  };
  const endDrag = () => {
    carouselRef.current?.classList.remove("is-dragging");
    drag.current.active = false;
    window.setTimeout(() => { drag.current.moved = false; }, 0);
  };

  const onCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") { event.preventDefault(); moveCarousel(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); moveCarousel(-1); }
  };

  return (
    <section id="projects" className="section-padding projects-section" aria-labelledby="projects-title">
      <div className="container-custom">
        <div className="projects-intro">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 id="projects-title" className="mt-3 font-bold text-foreground">Products I've built, from API to interface.</h2>
          </div>
          <p>Every screenshot comes from the running app or its live deployment. Each project lists its status, what it does, and what I built.</p>
        </div>

        <div className="projects-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects by type">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "is-active" : ""}
                aria-pressed={filter === item}
                onClick={() => { setFilter(item); carouselRef.current?.scrollTo({ left: 0 }); }}
              >
                {item} <span className="project-filter-count">{countFor(item)}</span>
              </button>
            ))}
          </div>
          <div className="project-carousel-controls">
            <p aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
            <button type="button" aria-label="Scroll to previous projects" onClick={() => moveCarousel(-1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" aria-label="Scroll to next projects" onClick={() => moveCarousel(1)}><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>

        <div
          className="project-grid"
          ref={carouselRef}
          role="region"
          aria-label="Projects carousel. Use the arrow keys to scroll."
          tabIndex={0}
          onKeyDown={onCarouselKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onDragStart={(event) => event.preventDefault()}
        >
          <ul className="project-track">
            {visibleProjects.map((project) => (
              <li key={project.slug} className="case-study">
                <button type="button" className="case-study__cover-button" onClick={() => openProject(project)} tabIndex={-1} aria-hidden="true">
                  <ProjectCover project={project} />
                </button>
                <div className="case-study__body">
                  <h3 className="case-study__heading">
                    <button type="button" onClick={() => openProject(project)}>
                      {project.title}<ArrowUpRight aria-hidden="true" />
                    </button>
                  </h3>
                  <p className="case-study__description">{project.summary}</p>
                  <p className="case-study__contribution">{[...project.frontend.slice(0, 3), ...project.backend.filter((item) => !item.includes(" ")).slice(0, 2)].join(" · ")}</p>
                  <button type="button" className="case-study__details-button" onClick={() => openProject(project)}>
                    View screenshots and details <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {selectedProject && <ProjectDetailsDialog key={selectedProject.slug} project={selectedProject} onClose={closeProject} />}

        <div className="github-note">
          <p>Older experiments and practice builds are on GitHub.</p>
          <a href="https://github.com/habbkad?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
