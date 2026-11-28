import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type MotionStyle,
  type Variants,
} from "motion/react";
import { BriefcaseBusiness, Check, ChevronDown, Sparkles } from "lucide-react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { experience, experienceContent } from "@/lib/portfolio-data";

type ExperienceItem = (typeof experience)[number];

const itemIn: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const markerIn: Variants = {
  hidden: { scale: 0, rotate: -90 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

const dateIn: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, x: 40, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease, staggerChildren: 0.07, delayChildren: 0.15 },
  },
};

const listIn: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const bulletIn: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section className="experience-section section-band" id="experience">
      <div className="section-inner">
        <motion.div
          className="section-heading-row"
          initial="hidden"
          variants={stagger}
          viewport={revealViewport}
          whileInView="show"
        >
          <div>
            <motion.p className="eyebrow" variants={fadeUp}>
              {experienceContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={experienceContent.heading.highlight}
              lead={experienceContent.heading.lead}
            />
          </div>
          <motion.p className="section-intro section-heading-aside" variants={fadeUp}>
            {experienceContent.intro}
          </motion.p>
        </motion.div>

        <div className="experience-timeline" ref={timelineRef}>
          <span className="experience-line" aria-hidden="true">
            <motion.span
              className="experience-line-fill"
              style={{ scaleY: lineProgress } as MotionStyle}
            />
          </span>
          {experience.map((item, index) => (
            <ExperienceRole index={index} item={item} key={item.role} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceRole({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isCurrent = item.dates.includes("Present");
  const preview = item.responsibilities.slice(0, experienceContent.previewCount);
  const extra = item.responsibilities.slice(experienceContent.previewCount);
  const listId = `experience-list-${index}`;

  return (
    <motion.article
      className={`experience-item${isCurrent ? " experience-item-current" : ""}`}
      initial="hidden"
      variants={itemIn}
      viewport={{ once: false, amount: 0.25 }}
      whileInView="show"
    >
      <motion.div className="experience-marker" aria-hidden="true" variants={markerIn}>
        {isCurrent && <span className="experience-marker-pulse" />}
        <span className="experience-marker-icon">
          {index === 0 ? <Sparkles /> : <BriefcaseBusiness />}
        </span>
      </motion.div>

      <motion.div className="experience-date" variants={dateIn}>
        {isCurrent && (
          <span className="experience-now">
            <span className="experience-now-dot" aria-hidden="true" />
            {experienceContent.currentLabel}
          </span>
        )}
        <span>{item.dates}</span>
      </motion.div>

      <motion.div className="experience-card" variants={cardIn}>
        <motion.span className="eyebrow" variants={fadeUp}>
          {item.organization}
        </motion.span>
        <motion.h3 variants={fadeUp}>{item.role}</motion.h3>
        <motion.p className="experience-description" variants={fadeUp}>
          {item.description}
        </motion.p>
        <motion.ul className="experience-responsibilities" id={listId} variants={listIn}>
          {preview.map((responsibility) => (
            <motion.li key={responsibility} variants={bulletIn}>
              <Check aria-hidden="true" />
              {responsibility}
            </motion.li>
          ))}
          <AnimatePresence initial={false}>
            {expanded &&
              extra.map((responsibility, extraIndex) => (
                <motion.li
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                  initial={{ opacity: 0, y: 10 }}
                  key={responsibility}
                  transition={{ duration: 0.4, ease, delay: extraIndex * 0.05 }}
                >
                  <Check aria-hidden="true" />
                  {responsibility}
                </motion.li>
              ))}
          </AnimatePresence>
        </motion.ul>
        {extra.length > 0 && (
          <motion.button
            aria-controls={listId}
            aria-expanded={expanded}
            className="experience-toggle"
            onClick={() => setExpanded((value) => !value)}
            type="button"
            variants={fadeUp}
          >
            {expanded
              ? experienceContent.showLessLabel
              : `${experienceContent.showMoreLabel} ${item.responsibilities.length}`}
            <ChevronDown aria-hidden="true" />
          </motion.button>
        )}
      </motion.div>
    </motion.article>
  );
}
