const skillGroups = [
  { category: "Frontend", skills: "React, Next.js, TypeScript, JavaScript (ES6+), Redux, TanStack Query, TanStack Table, Tailwind CSS, Vite, data visualisation, responsive UI, performance optimisation" },
  { category: "Backend and APIs", skills: "Node.js, NestJS, Express, Python, FastAPI, Pydantic, REST and GraphQL API design, OpenAPI with typed clients, WebSockets, payment gateway integration" },
  { category: "Databases", skills: "PostgreSQL, MySQL, MongoDB, TypeORM, SQLAlchemy, Mongoose, schema design, data migrations" },
  { category: "Testing", skills: "Jest, Cypress, Playwright, unit, integration and end-to-end testing" },
  { category: "Delivery and tools", skills: "AWS, Docker, CI/CD with GitHub Actions, Linux, Turborepo monorepos, monitoring, incident handling" },
  { category: "Security", skills: "OAuth, JWT, RBAC, multi-tenant data isolation, GDPR, OWASP practices; MSc focus on cyber security" },
  { category: "Mobile and AI", skills: "React Native, Expo, LLM-powered features with the OpenAI API, AI-assisted development" },
  { category: "Collaboration", skills: "Code reviews, mentoring, engineering standards and documentation, Scrum and Agile delivery" },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding" aria-labelledby="skills-title">
    <div className="container-custom">
      <div className="section-heading mb-12">
        <div>
          <p className="section-kicker">Skills</p>
          <h2 id="skills-title" className="mt-3 font-bold text-foreground">What I work with</h2>
        </div>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          Grouped by where they sit in a product, from the interface to delivery.
        </p>
      </div>

      <dl className="skill-list">
        {skillGroups.map((group) => (
          <div key={group.category} className="skill-row">
            <dt>{group.category}</dt>
            <dd>{group.skills}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default SkillsSection;
