import { motion, type Variants } from "motion/react";
import { Award, GraduationCap } from "lucide-react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { certification, education, educationContent } from "@/lib/portfolio-data";

const cardGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 46, rotateZ: -1.5 },
  show: {
    opacity: 1,
    y: 0,
    rotateZ: 0,
    transition: { duration: 0.8, ease, staggerChildren: 0.07, delayChildren: 0.25 },
  },
};

const cardLine: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const resultIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 18 } },
};

const capFloat: Variants = {
  hidden: { opacity: 0, y: 20, rotate: -25, scale: 0.6 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 14, delay: 0.3 },
  },
};

const certIn: Variants = {
  hidden: { opacity: 0, x: -60, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease, staggerChildren: 0.08, delayChildren: 0.35 },
  },
};

const certIcon: Variants = {
  hidden: { scale: 0, rotate: -120 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 16 } },
};

export function Education() {
  return (
    <section className="education-section section-band" id="education">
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
              {educationContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={educationContent.heading.highlight}
              lead={educationContent.heading.lead}
            />
          </div>
          <motion.span className="education-heading-icon" variants={capFloat}>
            <GraduationCap aria-hidden="true" />
          </motion.span>
        </motion.div>

        <motion.div
          className="education-grid"
          initial="hidden"
          variants={cardGrid}
          viewport={{ once: false, amount: 0.25 }}
          whileInView="show"
        >
          {education.map((item, index) => (
            <motion.article className="education-item" key={item.institution} variants={cardIn}>
              <span className="education-progress" aria-hidden="true" />
              <motion.div className="education-item-top" variants={cardLine}>
                <span className="education-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="education-dates">{item.dates}</span>
              </motion.div>
              <motion.h3 variants={cardLine}>{item.program}</motion.h3>
              <motion.p variants={cardLine}>{item.institution}</motion.p>
              <motion.span className="education-result" variants={resultIn}>
                {item.result}
              </motion.span>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="certification-line"
          initial="hidden"
          variants={certIn}
          viewport={revealViewport}
          whileInView="show"
        >
          <motion.span className="certification-icon" variants={certIcon}>
            <Award aria-hidden="true" />
          </motion.span>
          <div>
            <motion.span className="eyebrow" variants={cardLine}>
              {educationContent.certificationLabel} · {certification.year}
            </motion.span>
            <motion.h3 variants={cardLine}>{certification.name}</motion.h3>
            <motion.p variants={cardLine}>{certification.provider}</motion.p>
          </div>
          <span className="certification-shine" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
