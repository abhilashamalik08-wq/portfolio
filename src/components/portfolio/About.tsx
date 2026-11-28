import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { BriefcaseBusiness, GraduationCap, MapPin, Sparkles, Target } from "lucide-react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport as inView,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { aboutContent, portfolioHighlights } from "@/lib/portfolio-data";

const factIcons = {
  location: MapPin,
  education: GraduationCap,
  work: BriefcaseBusiness,
  focus: Target,
} as const;

export function About() {
  return (
    <section className="about-section section-band" id="about">
      <div className="section-inner about-layout">
        <motion.div
          className="about-head"
          initial="hidden"
          variants={stagger}
          viewport={inView}
          whileInView="show"
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            {aboutContent.eyebrow}
          </motion.p>
          <AnimatedHeading
            className="about-heading"
            highlight={aboutContent.heading.highlight}
            lead={aboutContent.heading.lead}
          />
        </motion.div>

        <div className="about-body">
          <ScrollRevealText className="section-intro about-intro" text={aboutContent.intro} />

          {aboutContent.paragraphs.map((segments, index) => (
            <motion.p
              className="about-paragraph"
              initial="hidden"
              key={index}
              variants={fadeUp}
              viewport={inView}
              whileInView="show"
            >
              {segments.map((segment, segmentIndex) =>
                "mark" in segment ? (
                  <motion.mark
                    className="about-mark"
                    key={segmentIndex}
                    transition={{ duration: 0.9, ease, delay: 0.4 + segmentIndex * 0.12 }}
                    variants={{
                      hidden: { backgroundSize: "0% 42%" },
                      show: { backgroundSize: "100% 42%" },
                    }}
                  >
                    {segment.text}
                  </motion.mark>
                ) : (
                  <span key={segmentIndex}>{segment.text}</span>
                ),
              )}
            </motion.p>
          ))}

          <motion.ul
            className="about-facts"
            initial="hidden"
            variants={stagger}
            viewport={inView}
            whileInView="show"
          >
            {aboutContent.facts.map((fact) => {
              const Icon = factIcons[fact.icon];
              return (
                <motion.li className="about-fact" key={fact.label} variants={fadeUp}>
                  <span className="about-fact-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="about-fact-text">
                    <span className="about-fact-label">{fact.label}</span>
                    <span className="about-fact-value">{fact.value}</span>
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.div
            className="about-signoff"
            initial="hidden"
            viewport={inView}
            whileInView="show"
          >
            <motion.span
              className="script-note"
              variants={{
                hidden: { clipPath: "inset(-20% 100% -20% 0)" },
                show: {
                  clipPath: "inset(-20% -5% -20% 0)",
                  transition: { duration: 1.2, ease: "easeInOut" },
                },
              }}
            >
              {aboutContent.signoff.script}
            </motion.span>
            <motion.span
              aria-hidden="true"
              className="about-signoff-rule"
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 0.6, ease, delay: 1 } },
              }}
            />
            <motion.span
              className="eyebrow"
              variants={{
                hidden: { opacity: 0, x: -10 },
                show: { opacity: 1, x: 0, transition: { duration: 0.6, ease, delay: 1.3 } },
              }}
            >
              {aboutContent.signoff.tag}
            </motion.span>
          </motion.div>
        </div>

        <PortraitCard />
      </div>

      <div className="highlight-strip">
        <motion.div
          className="section-inner highlight-strip-inner"
          initial="hidden"
          variants={stagger}
          viewport={{ once: false, amount: 0.6 }}
          whileInView="show"
        >
          <motion.span className="eyebrow highlight-heading" variants={fadeUp}>
            {aboutContent.highlightsHeading}
          </motion.span>
          <ul className="highlight-list">
            {portfolioHighlights.map((highlight) => (
              <motion.li
                className="highlight-item"
                key={highlight}
                variants={{
                  hidden: { opacity: 0, y: 14, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
                }}
              >
                <Sparkles aria-hidden="true" /> {highlight}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function ScrollRevealText({ text, className }: { text: string; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = text.split(" ");

  return (
    <p className={className} ref={ref}>
      {words.map((word, index) => (
        <ScrollWord
          key={`${word}-${index}`}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
          static={Boolean(reduceMotion)}
        >
          {word}
        </ScrollWord>
      ))}
    </p>
  );
}

function ScrollWord({
  children,
  progress,
  range,
  static: isStatic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  static: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={isStatic ? {} : { opacity }}>{children}</motion.span>{" "}
    </>
  );
}

function PortraitCard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotate = useTransform(smooth, [0, 0.45], reduceMotion ? [2, 2] : [9, 2]);
  const y = useTransform(smooth, [0, 1], reduceMotion ? [0, 0] : [60, -50]);
  const { portrait } = aboutContent;

  return (
    <motion.div
      className="about-artwork-wrap"
      initial={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.8, ease }}
      viewport={{ once: false, amount: 0.25 }}
      whileInView={{ opacity: 1, scale: 1 }}
    >
      <motion.div className="about-artwork" ref={ref} style={{ rotate, y }}>
        <div className="about-artwork-tilt">
          <div className="portrait-frame">
            <div className="portrait-frame-topline">
              <span>{portrait.label}</span>
              <span>01 / 01</span>
            </div>
            <div className="portrait-image-wrap">
              <img
                alt={portrait.alt}
                className="portrait-image"
                height="1200"
                loading="lazy"
                src={portrait.src}
                width="960"
              />
            </div>
            <span className="portrait-caption">{portrait.caption}</span>
          </div>
          <SpinningBadge text={portrait.badge} />
          <Sparkles aria-hidden="true" className="portrait-sparkle" />
          <span className="portrait-index">{portrait.location}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SpinningBadge({ text }: { text: string }) {
  return (
    <span aria-hidden="true" className="portrait-badge">
      <svg className="portrait-badge-ring" viewBox="0 0 120 120">
        <defs>
          <path d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" id="about-badge-circle" />
        </defs>
        <text>
          <textPath href="#about-badge-circle" textLength="272">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <Sparkles className="portrait-badge-core" />
    </span>
  );
}
