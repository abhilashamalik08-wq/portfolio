import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  caseStudies,
  certification,
  competencyGroups,
  contactDetails,
  education,
  expertiseAreas,
  experience,
  portfolioHighlights,
  tools,
  type CaseStudy,
} from "@/lib/portfolio-data";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

export function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal-up").forEach((element) => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) {
        element.classList.add("reveal-pending");
      }
      revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-28% 0px -58% 0px" },
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="portfolio-page">
      <PortfolioNavigation
        activeSection={activeSection}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((open) => !open)}
        onNavigate={() => setMenuOpen(false)}
      />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <ExperienceSection />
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
}: {
  activeSection: string;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <header className="site-nav-wrap">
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
                {item.label}
              </a>
            </Button>
          ))}
        </div>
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
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <div className="hero-topline">
          <span className="eyebrow hero-eyebrow">Personal portfolio / 2026</span>
          <Sparkles aria-hidden="true" className="hero-top-sparkle" />
        </div>

        <div className="hero-title-wrap">
          <h1 className="hero-title">portfolio</h1>
          <p className="hero-signature">Abhilasha Malik</p>
          <Sparkles aria-hidden="true" className="hero-sparkle hero-sparkle-one" />
          <Sparkles aria-hidden="true" className="hero-sparkle hero-sparkle-two" />
        </div>

        <div className="hero-bottom">
          <div className="hero-intro">
            <p className="hero-specialty">Brand Marketing <span>·</span> Digital Strategy <span>·</span> Creative Execution</p>
            <p className="hero-statement">
              Turning audience understanding into meaningful brand communication.
            </p>
          </div>
          <div className="hero-actions">
            <Button asChild className="hero-contact-link" size="sm" variant="ghost">
              <a href={`mailto:${contactDetails.email}`}>
                <Mail aria-hidden="true" /> Email
              </a>
            </Button>
            <LinkedInPlaceholder compact />
            <Button asChild className="hero-contact-link hero-scroll-link" size="sm" variant="ghost">
              <a href="#about">
                Scroll to explore <ArrowDown aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">01 — 08</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-band" id="about">
      <div className="section-inner about-layout">
        <div className="about-copy reveal-up">
          <SectionLabel>A little about me</SectionLabel>
          <h2 className="section-heading about-heading">Creativity meets strategy.</h2>
          <p className="section-intro">
            I&apos;m a marketing professional who brings together creativity, consumer understanding,
            and business thinking to build meaningful brand communication.
          </p>
          <p>
            Through my work across different industries, I&apos;ve developed experience in content
            strategy, campaign ideation, creative execution, and audience engagement. My academic
            background in Business Analytics has also strengthened my ability to approach marketing
            decisions with a data-driven mindset.
          </p>
          <p>
            I enjoy understanding what audiences connect with, translating business offerings into
            relevant communication, and building marketing strategies that support larger business
            goals.
          </p>
          <div className="about-signoff">
            <span className="script-note">Curious by nature.</span>
            <span className="about-signoff-rule" aria-hidden="true" />
            <span className="eyebrow">Thoughtful by design</span>
          </div>
        </div>

        <div className="about-artwork reveal-up">
          <div className="portrait-frame">
            <div className="portrait-frame-topline">
              <span>Portrait placeholder</span>
              <span>01 / 01</span>
            </div>
            <img
              alt="Illustrated portrait placeholder, ready to replace with a personal photo."
              className="portrait-image"
              height="1200"
              loading="lazy"
              src="/assets/profile-placeholder.jpg"
              width="960"
            />
            <span className="portrait-caption">Creative mind. Strategic thinking.</span>
          </div>
          <span className="portrait-badge">INTRODUCTION / ABOUT ME</span>
          <Sparkles aria-hidden="true" className="portrait-sparkle" />
          <span className="portrait-index">Delhi NCR · India</span>
        </div>
      </div>

      <div className="highlight-strip">
        <div className="section-inner highlight-strip-inner">
          <span className="eyebrow highlight-heading">The work I love</span>
          <div className="highlight-list">
            {portfolioHighlights.map((highlight) => (
              <span className="highlight-item" key={highlight}>
                <Sparkles aria-hidden="true" /> {highlight}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="expertise-section section-band" id="expertise">
      <div className="section-inner">
        <div className="section-heading-row reveal-up">
          <div>
            <SectionLabel>What I do</SectionLabel>
            <h2 className="section-heading">What I bring to the table.</h2>
          </div>
          <p className="section-intro section-heading-aside">
            From understanding audiences to executing ideas, I work across the complete marketing
            journey.
          </p>
        </div>

        <div className="expertise-grid">
          {expertiseAreas.map((area) => (
            <article className={`expertise-card expertise-card-${area.motif} reveal-up`} key={area.number}>
              <div className="expertise-card-top">
                <span className="expertise-number">{area.number} / 04</span>
                <ExpertiseIcon motif={area.motif} />
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <Sparkles aria-hidden="true" className="expertise-sparkle" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpertiseIcon({ motif }: { motif: string }) {
  if (motif === "strategy") return <Lightbulb aria-hidden="true" />;
  if (motif === "digital") return <Heart aria-hidden="true" />;
  if (motif === "creative") return <Sparkles aria-hidden="true" />;
  return <BarChart3 aria-hidden="true" />;
}

function Projects() {
  return (
    <section className="projects-section section-band" id="projects">
      <div className="section-inner">
        <div className="projects-heading reveal-up">
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="section-heading">Good ideas. Thoughtful strategy. Meaningful impact.</h2>
          </div>
          <p className="section-intro">
            A selection of independent marketing engagements across different industries, audiences,
            and business objectives.
          </p>
        </div>

        <div className="projects-list">
          {caseStudies.map((project, index) => (
            <ProjectCard index={index} key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: CaseStudy; index: number }) {
  return (
    <article className={`project-card project-card-${project.theme} reveal-up`}>
      <div className="project-art-wrap">
        <span className="project-number">Project {project.number}</span>
        <img
          alt={`Designed image placeholder for ${project.category.toLowerCase()} work.`}
          className="project-artwork"
          height="800"
          loading="lazy"
          src={project.artworkPath}
          width="1100"
        />
        <span className="project-art-caption">Creative to come · Project visual {project.number}</span>
      </div>
      <div className="project-copy">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.cardDescription}</p>
        <div className="project-tags" aria-label="Services">
          {project.services.slice(0, 3).map((service) => (
            <span className="project-tag" key={service}>{service}</span>
          ))}
          {project.services.length > 3 && (
            <span className="project-tag project-tag-more">+{project.services.length - 3}</span>
          )}
        </div>
        <ProjectDialog project={project} />
      </div>
      <span className="project-card-index" aria-hidden="true">0{index + 1}</span>
    </article>
  );
}

function ProjectDialog({ project }: { project: CaseStudy }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="project-open-button" variant="outline">
          Explore case study <ArrowUpRight aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="case-dialog-content">
        <div className={`case-dialog-art case-dialog-art-${project.theme}`}>
          <img
            alt={`Designed image placeholder for ${project.category.toLowerCase()} case study.`}
            height="800"
            src={project.artworkPath}
            width="1100"
          />
          <span>Project {project.number} · Case study</span>
        </div>
        <div className="case-dialog-body">
          <DialogHeader className="case-dialog-header">
            <span className="project-category">{project.category}</span>
            <DialogTitle>{project.title}</DialogTitle>
            <DialogDescription>{project.introduction}</DialogDescription>
          </DialogHeader>

          <div className="case-dialog-services">
            {project.services.map((service) => (
              <span className="project-tag" key={service}>{service}</span>
            ))}
          </div>

          <div className="case-detail-grid">
            <CaseDetail title="The challenge">
              <p>{project.challenge}</p>
            </CaseDetail>
            <CaseDetail title="Business purpose">
              <p>{project.businessPurpose}</p>
            </CaseDetail>
            <CaseDetail title="My role">
              <ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            </CaseDetail>
            <CaseDetail title="My approach">
              <ol>{project.approach.map((item) => <li key={item}>{item}</li>)}</ol>
            </CaseDetail>
          </div>

          <div className="case-demonstrates">
            <span className="eyebrow">What this project demonstrates</span>
            <p>{project.demonstrates}</p>
          </div>
          <p className="case-confidentiality-note">
            Shared without client names or unverified performance claims.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CaseDetail({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="case-detail">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="experience-section section-band" id="experience">
      <div className="section-inner">
        <div className="section-heading-row reveal-up">
          <div>
            <SectionLabel>Professional experience</SectionLabel>
            <h2 className="section-heading">My professional journey.</h2>
          </div>
          <p className="section-intro section-heading-aside">
            Experiences that shaped the way I think, communicate, and approach marketing.
          </p>
        </div>

        <div className="experience-timeline">
          {experience.map((item, index) => (
            <article className="experience-item reveal-up" key={item.role}>
              <div className="experience-marker" aria-hidden="true">
                <span>{index === 0 ? <Sparkles /> : <BriefcaseBusiness />}</span>
              </div>
              <div className="experience-date">{item.dates}</div>
              <div className="experience-copy">
                <span className="eyebrow">{item.organization}</span>
                <h3>{item.role}</h3>
                <p className="experience-description">{item.description}</p>
                <ul className="experience-responsibilities">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}><Check aria-hidden="true" />{responsibility}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section-band" id="skills">
      <div className="section-inner">
        <div className="section-heading-row reveal-up">
          <div>
            <SectionLabel>Skills & tools</SectionLabel>
            <h2 className="section-heading">My creative toolkit.</h2>
          </div>
          <p className="section-intro section-heading-aside">
            A mix of strategic thinking, hands-on creative work, and analytical tools.
          </p>
        </div>

        <div className="skill-groups">
          {competencyGroups.map((group, index) => (
            <section className="skill-group reveal-up" key={group.title}>
              <span className="skill-group-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-pills">
                {group.skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
              </div>
            </section>
          ))}
        </div>

        <div className="tools-area reveal-up">
          <div className="tools-heading">
            <span className="eyebrow">Tools & platforms</span>
            <p>Tools I use to plan, create, and understand the work.</p>
          </div>
          <div className="tools-grid">
            {tools.map((tool, index) => (
              <div className="tool-tile" key={tool}>
                <span className="tool-mark" aria-hidden="true">{toolInitials(tool)}</span>
                <span>{tool}</span>
                <ArrowUpRight aria-hidden="true" className="tool-arrow" />
                <span className="tool-index">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function toolInitials(tool: string) {
  if (tool === "Adobe Photoshop") return "Ps";
  if (tool === "Microsoft Excel") return "Ex";
  if (tool === "Microsoft PowerPoint") return "Pp";
  if (tool === "CRM Systems") return "CRM";
  return tool.split(" ").map((part) => part.charAt(0)).join("").slice(0, 2);
}

function Education() {
  return (
    <section className="education-section section-band" id="education">
      <div className="section-inner">
        <div className="section-heading-row reveal-up">
          <div>
            <SectionLabel>Education & certification</SectionLabel>
            <h2 className="section-heading">Learning never stops.</h2>
          </div>
          <GraduationCap aria-hidden="true" className="education-heading-icon" />
        </div>

        <div className="education-grid">
          {education.map((item, index) => (
            <article className="education-item reveal-up" key={item.institution}>
              <div className="education-item-top">
                <span className="education-number">0{index + 1}</span>
                <span className="education-dates">{item.dates}</span>
              </div>
              <h3>{item.program}</h3>
              <p>{item.institution}</p>
              <span className="education-result">{item.result}</span>
            </article>
          ))}
        </div>

        <div className="certification-line reveal-up">
          <span className="certification-icon"><GraduationCap aria-hidden="true" /></span>
          <div>
            <span className="eyebrow">Certification · {certification.year}</span>
            <h3>{certification.name}</h3>
            <p>{certification.provider}</p>
          </div>
          <ArrowUpRight aria-hidden="true" className="certification-arrow" />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-band" id="contact">
      <div className="section-inner contact-layout">
        <div className="contact-copy reveal-up">
          <SectionLabel>Let&apos;s work together</SectionLabel>
          <h2>Let&apos;s create something meaningful together!</h2>
          <p className="script-note contact-script">Good ideas start with a conversation.</p>
          <Sparkles aria-hidden="true" className="contact-sparkle contact-sparkle-one" />
          <Sparkles aria-hidden="true" className="contact-sparkle contact-sparkle-two" />
        </div>

        <div className="contact-card reveal-up">
          <span className="eyebrow">A good place to start</span>
          <a className="contact-row" href={`mailto:${contactDetails.email}`}>
            <span className="contact-icon"><Mail aria-hidden="true" /></span>
            <span className="contact-value"><small>Email</small>{contactDetails.email}</span>
            <ArrowUpRight aria-hidden="true" className="contact-arrow" />
          </a>
          <a className="contact-row" href={`tel:${contactDetails.phone.replaceAll(" ", "")}`}>
            <span className="contact-icon"><Phone aria-hidden="true" /></span>
            <span className="contact-value"><small>Phone</small>{contactDetails.phone}</span>
            <ArrowUpRight aria-hidden="true" className="contact-arrow" />
          </a>
          <div className="contact-row contact-row-placeholder" aria-label={`LinkedIn: ${contactDetails.linkedin}`}>
            <span className="contact-icon"><Linkedin aria-hidden="true" /></span>
            <span className="contact-value"><small>LinkedIn</small>{contactDetails.linkedin}</span>
            <Button
              className="contact-placeholder-button"
              disabled
              size="sm"
              title="Add your LinkedIn profile URL to activate this link"
              variant="outline"
            >
              URL needed
            </Button>
          </div>
          <Button asChild className="contact-cta" size="lg">
            <a href={`mailto:${contactDetails.email}`}>
              Get in touch <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <footer className="portfolio-footer">
        <div className="section-inner footer-inner">
          <span>Designed with creativity & strategy.</span>
          <a href="#home">Abhilasha Malik <ArrowUpRight aria-hidden="true" /></a>
          <span>© Abhilasha Malik 2026</span>
        </div>
      </footer>
    </section>
  );
}

function LinkedInPlaceholder({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`linkedin-placeholder${compact ? " linkedin-placeholder-compact" : ""}`}>
      <Linkedin aria-hidden="true" />
      <span>LinkedIn</span>
      {!compact && <small>{contactDetails.linkedin}</small>}
    </span>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="eyebrow section-label">{children}</p>;
}