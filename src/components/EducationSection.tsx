const education = [
  {
    degree: "MSc Computer Science (Focus: Cyber Security)",
    institution: "SRH University of Applied Sciences",
    location: "Berlin, Germany",
    period: "Sep 2024 – Apr 2026",
    status: "Graduated",
    description: "Specialised in cyber security and secure software development.",
  },
  {
    degree: "Computer Engineering",
    institution: "Ghana Communication Technology University",
    location: "Accra, Ghana",
    period: "Sep 2016 – Apr 2020",
    status: "Completed",
    description: "Foundation in computer engineering and software development.",
  },
  {
    degree: "Software Engineering",
    institution: "Codetrain Africa",
    location: "Accra, Ghana",
    period: "Jun 2017 – May 2018",
    status: "Completed",
    description: "Full-time software engineering programme covering web and mobile development.",
  },
];

const languages = [
  { name: "English", level: "C2, fluent" },
  { name: "German", level: "A1, currently improving" },
];

const EducationSection = () => (
  <section id="education" className="section-padding bg-muted/35" aria-labelledby="education-title">
    <div className="container-custom">
      <div className="section-heading mb-10">
        <div>
          <p className="section-kicker">Education</p>
          <h2 id="education-title" className="mt-3 font-bold text-foreground">Education and languages</h2>
        </div>
      </div>
      <div className="grid max-w-6xl gap-x-12 md:grid-cols-2 xl:grid-cols-3">
        {education.map((item) => (
          <article key={item.degree} className="education-item">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold leading-snug text-foreground">{item.degree}</h3>
                <p className="mt-2 font-medium text-primary">{item.institution}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
              </div>
              <span className="shrink-0 rounded-sm bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{item.status}</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{item.period}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 max-w-5xl">
        <h3 className="text-lg font-semibold text-foreground">Languages</h3>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
          {languages.map((language) => <li key={language.name}><span className="font-medium text-foreground">{language.name}:</span> {language.level}</li>)}
        </ul>
      </div>
    </div>
  </section>
);

export default EducationSection;
