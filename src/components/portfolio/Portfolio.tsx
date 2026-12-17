import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { BrandProcess } from "@/components/portfolio/BrandProcess";
import { Expertise } from "@/components/portfolio/Expertise";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { installClickSounds } from "@/lib/click-sound";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise", sections: ["expertise", "process"] },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skillset", id: "skills", sections: ["skills", "education"] },
] as const;

const sectionToNav = new Map<string, string>();
navigation.forEach((item) => {
  const sections: readonly string[] = "sections" in item ? item.sections : [item.id];
  sections.forEach((section) => sectionToNav.set(section, item.id));
});

export function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => installClickSounds(), []);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(sectionToNav.get(entry.target.id) ?? "");
        });
      },
      { rootMargin: "-28% 0px -58% 0px" },
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        });
      },
      { rootMargin: "120px 0px" },
    );

    document.querySelectorAll("main > section[id]").forEach((section) => {
      sectionObserver.observe(section);
      visibilityObserver.observe(section);
    });

    return () => {
      sectionObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div className="portfolio-page">
      <PortfolioNavigation
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
        scrolled={scrolled}
      />
      <main>
        <Hero />
        <About />
        <Expertise />
        <BrandProcess />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}

function PortfolioNavigation({
  activeSection,
  menuOpen,
  onMenuToggle,
  onNavigate,
  scrolled,
}: {
  activeSection: string;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onNavigate: () => void;
  scrolled: boolean;
}) {
  return (
    <header className={`site-nav-wrap${scrolled ? " site-nav-scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="nav-brand" href="#home" onClick={onNavigate}>
          <span className="nav-brand-initials" aria-hidden="true">
            AM
          </span>
          <span>Abhilasha Malik</span>
          <Sparkles aria-hidden="true" className="nav-brand-sparkle" />
        </a>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          {navigation.map((item) => (
            <Button
              asChild
              className={`nav-link${activeSection === item.id ? " nav-link-active" : ""}`}
              key={item.id}
              onClick={onNavigate}
              size="sm"
              variant="ghost"
            >
              <a
                aria-current={activeSection === item.id ? "location" : undefined}
                href={`#${item.id}`}
              >
                {activeSection === item.id && (
                  <motion.span
                    aria-hidden="true"
                    className="nav-link-indicator"
                    layoutId="nav-link-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-link-label">{item.label}</span>
              </a>
            </Button>
          ))}
        </div>
        <div className="nav-actions">
          <Button asChild className="nav-cta" size="sm">
            <a href="#contact" onClick={onNavigate}>
              Let&apos;s talk <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="nav-menu-button"
            onClick={onMenuToggle}
            size="icon"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </nav>
    </header>
  );
}
