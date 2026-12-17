import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="section-padding bg-muted/35">
    <div className="container-custom grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
      <div>
        <p className="section-kicker">About</p>
        <h2 className="mt-3 max-w-xl font-bold leading-tight text-foreground">
          I care about software that stays useful after launch.
        </h2>
      </div>

      <div className="max-w-2xl">
        <p className="text-lg leading-8 text-muted-foreground">
          I’m a Berlin-based full stack engineer with 5+ years of professional experience (since January 2021). I’m strongest in TypeScript, React and Next.js, with backend services in Node.js/NestJS and Python/FastAPI on PostgreSQL and MySQL. At Kutana Pay I build data-heavy dashboards, internal tools and payment gateway integrations, with security and GDPR built in. Before that I freelanced for Rewindbar and worked at Codetrain Africa as a software developer and bootcamp instructor, where I mentored more than 400 engineers. I hold an MSc in Computer Science with a focus on cyber security.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="sm" variant="outline" className="rounded-md">
            <a href="https://github.com/habbkad" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> GitHub <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="rounded-md">
            <a href="https://www.linkedin.com/in/habib-kadiri-b1237a188" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-4 w-4" /> LinkedIn <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="rounded-md">
            <a href="mailto:habkad97@gmail.com"><Mail className="mr-2 h-4 w-4" /> Email</a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
