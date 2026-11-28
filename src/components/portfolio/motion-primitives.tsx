import { Fragment } from "react";
import { motion, type Variants } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export const revealViewport = { once: false, amount: 0.35 } as const;

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};

const wordRise: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease } },
};

const underlineDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: "easeInOut", delay: 0.55 },
  },
};

/** Section heading whose words rise in and whose final word gets a hand-drawn underline. Must sit inside a parent that drives the `hidden`/`show` variants. */
export function AnimatedHeading({
  lead,
  highlight,
  className,
}: {
  lead: string;
  highlight: string;
  className?: string;
}) {
  const words = lead.split(" ");
  return (
    <motion.h2 className={`section-heading${className ? ` ${className}` : ""}`} variants={stagger}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="anim-word-mask">
            <motion.span className="anim-word" variants={wordRise}>
              {word}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
      <span className="anim-word-highlight">
        <span className="anim-word-mask">
          <motion.span className="anim-word" variants={wordRise}>
            {highlight}
          </motion.span>
        </span>
        <svg
          aria-hidden="true"
          className="anim-underline"
          preserveAspectRatio="none"
          viewBox="0 0 300 24"
        >
          <motion.path
            d="M4 16 C 60 6, 120 20, 180 11 S 270 6, 296 13"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="7"
            variants={underlineDraw}
          />
        </svg>
      </span>
    </motion.h2>
  );
}
