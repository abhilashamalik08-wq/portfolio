import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, type Variants } from "motion/react";
import { Lightbulb, Megaphone, Sparkles } from "lucide-react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { expertiseAreas, expertiseContent } from "@/lib/portfolio-data";

type ExpertiseArea = (typeof expertiseAreas)[number];

const gridStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const cardIn: Variants = {
  hidden: (index: number) => ({
    opacity: 0,
    y: 56,
    rotate: index % 2 === 0 ? -3 : 3,
    scale: 0.96,
  }),
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 140, damping: 20 },
  },
};

const numberIn: Variants = {
  hidden: { x: 40, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 0.9, ease, delay: 0.25 } },
};

const tagList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.45 } },
};

const tagIn: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.85 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 22 } },
};

export function Expertise() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const index = Math.round(track.scrollLeft / (firstCard.offsetWidth + gap));
    setActiveCard(Math.min(Math.max(index, 0), expertiseAreas.length - 1));
  };

  const scrollToCard = (index: number) => {
    const card = trackRef.current?.children[index] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <section className="expertise-section section-band" id="expertise">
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
              {expertiseContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={expertiseContent.heading.highlight}
              lead={expertiseContent.heading.lead}
            />
          </div>
          <motion.p className="section-intro section-heading-aside" variants={fadeUp}>
            {expertiseContent.intro}
          </motion.p>
        </motion.div>

        <motion.div
          className="expertise-grid"
          initial="hidden"
          onScroll={handleTrackScroll}
          ref={trackRef}
          variants={gridStagger}
          viewport={{ once: false, amount: 0.2 }}
          whileInView="show"
        >
          {expertiseAreas.map((area, index) => (
            <ExpertiseCard area={area} index={index} key={area.number} />
          ))}
        </motion.div>

        <div className="expertise-dots" role="tablist" aria-label="Expertise cards">
          {expertiseAreas.map((area, index) => (
            <button
              aria-label={`Show ${area.title}`}
              aria-selected={activeCard === index}
              className="expertise-dot"
              key={area.number}
              onClick={() => scrollToCard(index)}
              role="tab"
              type="button"
            >
              {activeCard === index && (
                <motion.span className="expertise-dot-fill" layoutId="expertise-dot-fill" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpertiseCard({ area, index }: { area: ExpertiseArea; index: number }) {
  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };

  return (
    <motion.article
      className={`expertise-card expertise-card-${area.motif}`}
      custom={index}
      onPointerMove={handlePointerMove}
      variants={cardIn}
    >
      <span className="expertise-glow" aria-hidden="true" />
      <motion.span className="expertise-bignum" aria-hidden="true" variants={numberIn}>
        {area.number}
      </motion.span>
      <div className="expertise-card-top">
        <span className="expertise-number">
          {area.number} / {String(expertiseAreas.length).padStart(2, "0")}
        </span>
        <span className={`expertise-icon expertise-icon-${area.motif}`} aria-hidden="true">
          <ExpertiseIcon motif={area.motif} />
        </span>
      </div>
      <h3>{area.title}</h3>
      <p>{area.description}</p>
      <motion.ul className="expertise-tags" variants={tagList}>
        {area.tags.map((tag) => (
          <motion.li className="expertise-tag" key={tag} variants={tagIn}>
            {tag}
          </motion.li>
        ))}
      </motion.ul>
    </motion.article>
  );
}

function ExpertiseIcon({ motif }: { motif: ExpertiseArea["motif"] }) {
  if (motif === "strategy") return <Lightbulb />;
  if (motif === "digital") return <Megaphone />;
  if (motif === "creative") return <Sparkles />;
  return (
    <svg className="expertise-bars" fill="none" viewBox="0 0 24 24">
      <path d="M3 21h18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      <rect height="7" rx="1" width="3.4" x="5" y="12" />
      <rect height="11" rx="1" width="3.4" x="10.3" y="8" />
      <rect height="15" rx="1" width="3.4" x="15.6" y="4" />
    </svg>
  );
}
