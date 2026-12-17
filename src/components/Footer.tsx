
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 border-t border-border/50 bg-muted/30 relative">
      <div className="container-custom">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#hero" className="text-base font-bold tracking-tight text-foreground">Habib Kadiri<span className="text-primary">.</span></a>
            <p className="mt-1 text-sm text-muted-foreground">Full-stack software developer · Berlin</p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="icon" asChild className="rounded-md">
              <a href="https://github.com/habbkad" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="rounded-md">
              <a href="https://linkedin.com/in/habib-kadiri-b1237a188" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="icon" asChild className="rounded-md">
              <a href="mailto:habkad97@gmail.com" aria-label="Email Habib">
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-between gap-5 md:justify-end">
            <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Habib Kadiri</p>
            <Button onClick={scrollToTop} variant="ghost" size="sm" className="rounded-md">
              <ArrowUp className="mr-2 h-4 w-4" /> Back to top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
