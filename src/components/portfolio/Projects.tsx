import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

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
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { caseStudies, projectsContent, type CaseStudy } from "@/lib/portfolio-data";

const STACK_OFFSET = 26;
const STACK_SCALE_STEP = 0.05;

const cardContent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
};

const artReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0% round 14px)" },
  show: {
    clipPath: "inset(0% 0% 0% 0% round 14px)",
    transition: { duration: 1.1, ease },
  },
};

const artZoom: Variants = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.4, ease } },
};

const numberIn: Variants = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 1, ease, delay: 0.35 } },
};

const tagList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const tagIn: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.85 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 22 } },
};

export function Projects() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="projects-section section-band" id="projects">
      <div className="section-inner">
        <motion.div
          className="projects-heading"
          initial="hidden"
          variants={stagger}
          viewport={revealViewport}
          whileInView="show"
        >
          <div>
            <motion.p className="eyebrow" variants={fadeUp}>
              {projectsContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={projectsContent.heading.highlight}
              lead={projectsContent.heading.lead}
            />
          </div>
          <motion.p className="section-intro" variants={fadeUp}>
            {projectsContent.intro}
          </motion.p>
        </motion.div>

        <div className="projects-stack" ref={stackRef}>
          {caseStudies.map((project, index) => (
            <ProjectCard
              index={index}
              key={project.id}
              progress={scrollYProgress}
              project={project}
              total={caseStudies.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: CaseStudy;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const [open, setOpen] = useState(false);
  const depth = total - 1 - index;
  const stackScale = useTransform(progress, [index / total, 1], [1, 1 - depth * STACK_SCALE_STEP]);
  const stackShade = useTransform(progress, [index / total, 1], [0, depth * 0.12]);

  const handleArtPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--py", `${event.clientY - bounds.top}px`);
  };

  return (
    <div
      className="project-stack-item"
      style={{ "--stack-top": `${index * STACK_OFFSET}px` } as CSSProperties}
    >
      <motion.article
        className={`project-card project-card-${project.theme}`}
        initial="hidden"
        style={{ "--stack-scale": stackScale, "--stack-shade": stackShade } as MotionStyle}
        variants={cardContent}
        viewport={{ once: false, amount: 0.3 }}
        whileInView="show"
      >
        <motion.button
          aria-label={`${projectsContent.hoverLabel}: ${project.title}`}
          className="project-art-wrap"
          onClick={() => setOpen(true)}
          onPointerMove={handleArtPointerMove}
          type="button"
          variants={artReveal}
        >
          <motion.img
            alt=""
            className="project-artwork"
            height="800"
            loading="lazy"
            src={project.artworkPath}
            variants={artZoom}
            width="1100"
          />
          <span className="project-number">Project {project.number}</span>
          <span className="project-art-caption">Creative to come · Visual {project.number}</span>
          <span className="project-cursor" aria-hidden="true">
            {projectsContent.hoverLabel} <ArrowUpRight />
          </span>
        </motion.button>

        <div className="project-copy">
          <motion.span className="project-category" variants={fadeUp}>
            {project.category}
          </motion.span>
          <motion.h3 variants={fadeUp}>{project.title}</motion.h3>
          <motion.p variants={fadeUp}>{project.cardDescription}</motion.p>
          <motion.div className="project-tags" aria-label="Services" variants={tagList}>
            {project.services.slice(0, 3).map((service) => (
              <motion.span className="project-tag" key={service} variants={tagIn}>
                {service}
              </motion.span>
            ))}
            {project.services.length > 3 && (
              <motion.span className="project-tag project-tag-more" variants={tagIn}>
                +{project.services.length - 3}
              </motion.span>
            )}
          </motion.div>
          <motion.div variants={fadeUp}>
            <ProjectDialog onOpenChange={setOpen} open={open} project={project} />
          </motion.div>
          <motion.span className="project-bignum" aria-hidden="true" variants={numberIn}>
            {project.number}
          </motion.span>
        </div>
        <span className="project-shade" aria-hidden="true" />
      </motion.article>
    </div>
  );
}

const dialogStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

function ProjectDialog({
  project,
  open,
  onOpenChange,
}: {
  project: CaseStudy;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger asChild>
        <Button className="project-open-button" variant="outline">
          {projectsContent.cta}
          <span className="project-open-arrow" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="case-dialog-content">
        <div className={`case-dialog-art case-dialog-art-${project.theme}`}>
          <motion.img
            alt={`Designed image placeholder for ${project.category.toLowerCase()} case study.`}
            animate={{ scale: 1, opacity: 1 }}
            height="800"
            initial={{ scale: 1.12, opacity: 0 }}
            src={project.artworkPath}
            transition={{ duration: 0.9, ease }}
            width="1100"
          />
          <span>Project {project.number} · Case study</span>
        </div>
        <motion.div
          animate="show"
          className="case-dialog-body"
          initial="hidden"
          variants={dialogStagger}
        >
          <DialogHeader className="case-dialog-header">
            <motion.span className="project-category" variants={fadeUp}>
              {project.category}
            </motion.span>
            <motion.div variants={fadeUp}>
              <DialogTitle>{project.title}</DialogTitle>
            </motion.div>
            <motion.div variants={fadeUp}>
              <DialogDescription>{project.introduction}</DialogDescription>
            </motion.div>
          </DialogHeader>

          <motion.div className="case-dialog-services" variants={tagList}>
            {project.services.map((service) => (
              <motion.span className="project-tag" key={service} variants={tagIn}>
                {service}
              </motion.span>
            ))}
          </motion.div>

          <motion.div className="case-detail-grid" variants={dialogStagger}>
            <CaseDetail title="The challenge">
              <p>{project.challenge}</p>
            </CaseDetail>
            <CaseDetail title="Business purpose">
              <p>{project.businessPurpose}</p>
            </CaseDetail>
            <CaseDetail title="My role">
              <ul>
                {project.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseDetail>
            <CaseDetail title="My approach">
              <ol>
                {project.approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </CaseDetail>
          </motion.div>

          <motion.div className="case-demonstrates" variants={fadeUp}>
            <span className="eyebrow">What this project demonstrates</span>
            <p>{project.demonstrates}</p>
          </motion.div>
          <motion.p className="case-confidentiality-note" variants={fadeUp}>
            Shared without client names or unverified performance claims.
          </motion.p>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

function CaseDetail({ children, title }: { children: ReactNode; title: string }) {
  return (
    <motion.section className="case-detail" variants={fadeUp}>
      <h3>{title}</h3>
      {children}
    </motion.section>
  );
}
