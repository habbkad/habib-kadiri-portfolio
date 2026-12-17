import { Button } from "@/components/ui/button";
import { MapPin, Download, ArrowRight } from "lucide-react";
import me from "@/assets/me.png";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container-custom hero-section__grid">
        <div className="hero-copy">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="availability-dot" aria-hidden="true" />
            Full Stack Engineer · Berlin, Germany
          </div>
          <h1 className="mt-7 max-w-3xl text-[clamp(3.2rem,7vw,6.6rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-foreground">
            Habib Kadiri
          </h1>
          <p className="mt-7 max-w-2xl text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-3xl">
            I build web products end to end: data model, API, interface, tests and deployment.
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
            Full Stack Developer at Kutana Pay, building React and TypeScript dashboards, backend APIs and payment gateway integrations in regulated fintech.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-md px-5 shadow-none">
              <a href={`${import.meta.env.BASE_URL}cv.pdf`} download="Habib-Kadiri-Resume-Fullstack.pdf">
                <Download className="mr-2 h-4 w-4" /> Download CV
              </a>
            </Button>
            <Button
              variant="outline"
              onClick={scrollToContact}
              size="lg"
              className="h-12 rounded-md !border-white/30 !bg-transparent !text-white px-5 hover:!bg-white/10"
            >
              Contact me <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="mt-11 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6">
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground">5+ years</p>
              <p className="mt-1 text-sm text-muted-foreground">shipping production software</p>
            </div>
            <div className="hidden h-10 w-px bg-border sm:block" aria-hidden="true" />
            <div>
              <p className="text-2xl font-bold tracking-tight text-foreground">400+</p>
              <p className="mt-1 text-sm text-muted-foreground">engineers mentored</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground sm:ml-auto">
              <MapPin className="h-4 w-4 text-primary" /> Berlin, Germany
            </div>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="hero-portrait__backdrop" aria-hidden="true" />
          <img src={me} alt="Habib Kadiri" {...{ fetchpriority: "high" }} />
          <div className="hero-portrait__caption">
            <span>TypeScript · React · Node.js · Python</span>
            <span className="font-mono">Fintech</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
