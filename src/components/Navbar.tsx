import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
      isScrolled ? "is-scrolled border-border/80 bg-background/90 shadow-sm backdrop-blur-md" : "border-transparent bg-background/70 backdrop-blur-sm"
    }`}>
      <nav className="container-custom flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#hero" onClick={() => setIsOpen(false)} className="text-base font-bold tracking-tight text-foreground">
          Habib Kadiri<span className="text-primary">.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link" onClick={() => setIsOpen(false)}>
              {item.name}
            </a>
          ))}
          <a className="nav-resume" href={`${import.meta.env.BASE_URL}cv.pdf`} download="Habib-Kadiri-Resume-Fullstack.pdf"><Download aria-hidden="true" /> Resume</a>
          <Button aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme} variant="ghost" size="icon" className="h-9 w-9">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme} variant="ghost" size="icon" className="h-9 w-9">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-background px-6 py-3 md:hidden">
          <div className="container-custom flex flex-col">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="rounded-md px-2 py-3 text-left text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground" onClick={() => setIsOpen(false)}>
                {item.name}
              </a>
            ))}
            <a className="mobile-resume" href={`${import.meta.env.BASE_URL}cv.pdf`} download="Habib-Kadiri-Resume-Fullstack.pdf"><Download aria-hidden="true" /> Download CV</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
