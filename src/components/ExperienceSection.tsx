const experiences = [
  {
    title: "Full Stack Developer",
    company: "Kutana Pay",
    period: "Apr 2025 – Present",
    location: "Berlin, Germany",
    points: [
      "Build data-heavy React/TypeScript dashboards and internal tools for operations teams, end to end from data model and backend APIs to UI and tests, in a regulated fintech environment.",
      "Integrate third-party payment gateway APIs and manage data flow between frontend, backend services and the database, with security and GDPR built in.",
      "Built a standardised reporting framework that gives stakeholders key performance metrics at a glance, and wrote the engineering standards and documentation the team relies on.",
    ],
  },
  {
    title: "Software Developer (Freelance)",
    company: "Rewindbar",
    period: "Apr 2024 – Mar 2025",
    location: "Remote",
    points: [
      "Reduced project delivery time by 15% by refactoring the frontend architecture into reusable components and streamlining how business requirements became features.",
      "Built a membership system end to end, with frontend and backend API integration, for a medical cosmetic agency website.",
    ],
  },
  {
    title: "Software Developer",
    company: "Codetrain Africa",
    period: "Jan 2021 – Mar 2024",
    location: "Accra, Ghana",
    points: [
      "Increased user engagement by 25% by designing scalable React applications integrated with RESTful backend APIs.",
      "Cut development time by 15% and removed manual testing from release workflows by introducing automated testing, CI/CD pipelines and Agile practices.",
    ],
  },
  {
    title: "Coding Bootcamp Instructor & Mentor",
    company: "Codetrain Africa",
    period: "Jan 2020 – Mar 2024",
    location: "Accra, Ghana",
    points: [
      "Mentored and taught 400+ engineers in React, React Native, TypeScript, JavaScript and Node.js, contributing to a 90% placement rate in technology roles.",
      "Designed a JavaScript/TypeScript curriculum for 150+ students, reaching 95% satisfaction and a 30% rise in average test scores.",
      "Reviewed and debugged 10+ projects every week, giving clear, constructive code review feedback.",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding" aria-labelledby="experience-title">
    <div className="container-custom">
      <div className="section-heading mb-12">
        <div>
          <p className="section-kicker">Experience</p>
          <h2 id="experience-title" className="mt-3 font-bold text-foreground">Professional experience</h2>
        </div>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          Product engineering, payments and technical education across Berlin and Accra.
        </p>
      </div>

      <div className="max-w-5xl">
        {experiences.map((experience) => (
          <article key={`${experience.company}-${experience.title}`} className="experience-row">
            <div className="experience-row__meta">
              <p className="font-mono text-sm font-medium text-foreground">{experience.period}</p>
              <p className="mt-1 text-sm text-muted-foreground">{experience.location}</p>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{experience.title}</h3>
                <p className="font-medium text-primary">{experience.company}</p>
              </div>
              <ul className="experience-points">
                {experience.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
