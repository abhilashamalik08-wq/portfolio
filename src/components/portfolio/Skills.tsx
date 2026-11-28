import { motion, type Variants } from "motion/react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { competencyGroups, skillsContent, tools } from "@/lib/portfolio-data";

const groupGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const groupIn: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease, staggerChildren: 0.05, delayChildren: 0.25 },
  },
};

const pillIn: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 340, damping: 22 } },
};

const toolInitialOverrides: Record<string, string> = {
  "Adobe Photoshop": "Ps",
  "Microsoft Excel": "Ex",
  "Microsoft PowerPoint": "Pp",
  "CRM Systems": "CRM",
};

function toolInitials(tool: string) {
  return (
    toolInitialOverrides[tool] ??
    tool
      .split(" ")
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
  );
}

export function Skills() {
  const half = Math.ceil(tools.length / 2);
  const rows = [tools.slice(0, half), tools.slice(half)];

  return (
    <section className="skills-section section-band" id="skills">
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
              {skillsContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={skillsContent.heading.highlight}
              lead={skillsContent.heading.lead}
            />
          </div>
          <motion.p className="section-intro section-heading-aside" variants={fadeUp}>
            {skillsContent.intro}
          </motion.p>
        </motion.div>

        <motion.div
          className="skill-groups"
          initial="hidden"
          variants={groupGrid}
          viewport={{ once: false, amount: 0.2 }}
          whileInView="show"
        >
          {competencyGroups.map((group, index) => (
            <motion.section
              className={`skill-group skill-group-${index + 1}`}
              key={group.title}
              variants={groupIn}
            >
              <span className="skill-group-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{group.title}</h3>
              <ul className="skill-pills">
                {group.skills.map((skill) => (
                  <motion.li className="skill-pill" key={skill} variants={pillIn}>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          ))}
        </motion.div>

        <motion.div
          className="tools-area"
          initial="hidden"
          variants={stagger}
          viewport={revealViewport}
          whileInView="show"
        >
          <div className="tools-heading">
            <motion.span className="eyebrow" variants={fadeUp}>
              {skillsContent.toolsEyebrow}
            </motion.span>
            <motion.p variants={fadeUp}>{skillsContent.toolsIntro}</motion.p>
          </div>
          <motion.div className="tools-marquee" variants={fadeUp}>
            <ul className="sr-only">
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            {rows.map((row, rowIndex) => (
              <div
                aria-hidden="true"
                className={`tools-row${rowIndex % 2 === 1 ? " tools-row-reverse" : ""}`}
                key={rowIndex}
              >
                <div className="tools-track">
                  {[...row, ...row, ...row, ...row].map((tool, index) => (
                    <span className="tool-tile" key={`${tool}-${index}`}>
                      <span className="tool-mark">{toolInitials(tool)}</span>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
