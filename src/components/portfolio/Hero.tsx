import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { caseStudies, contactDetails, gmailComposeUrl, heroContent } from "@/lib/portfolio-data";

const ease = [0.22, 1, 0.36, 1] as const;

// Above-the-fold entrances run in CSS so content paints before JS hydrates.
const enterDelay = (seconds: number) => ({ "--enter-delay": `${seconds}s` }) as CSSProperties;

const DECK_INTERVAL_MS = 3000;

const deckSlots = [
  { x: "0%", y: "0%", rotate: -2, scale: 1, zIndex: 3, opacity: 1 },
  { x: "13%", y: "-7%", rotate: 6, scale: 0.92, zIndex: 2, opacity: 1 },
  { x: "-13%", y: "7%", rotate: -9, scale: 0.86, zIndex: 1, opacity: 1 },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduceMotion ? 1 : 0.2]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section || event.pointerType !== "mouse") return;
    const bounds = section.getBoundingClientRect();
    section.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    section.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section className="hero-section" id="home" onPointerMove={handlePointerMove} ref={sectionRef}>
      <HeroBackdrop />

      <div className="hero-inner">
        <motion.div className="hero-content" style={{ y: contentY, opacity: contentOpacity }}>
          <p className="hero-availability hero-enter" style={enterDelay(0.1)}>
            <span className="hero-availability-dot" aria-hidden="true" />
            {heroContent.availability}
          </p>

          <h1 className="hero-name">
            <span className="sr-only">
              {heroContent.firstName} {heroContent.lastName}, {heroContent.role}
            </span>
            <span aria-hidden="true" className="hero-name-line">
              <PenWrite delay={0.25} duration={1.3} text={heroContent.firstName} />
            </span>
            <span aria-hidden="true" className="hero-name-line">
              <PenWrite
                className="hero-write-gradient"
                delay={1.35}
                duration={0.95}
                text={heroContent.lastName}
              />
              <span className="hero-name-script">portfolio</span>
            </span>
          </h1>

          <p className="hero-role hero-enter" style={enterDelay(0.2)}>
            {heroContent.role} focused on <RotatingWord words={heroContent.rotatingFocus} />
          </p>

          <p className="hero-statement hero-enter" style={enterDelay(0.3)}>
            {heroContent.statement}
          </p>

          <div className="hero-actions hero-enter" style={enterDelay(0.4)}>
            <Magnetic>
              <Button asChild className="hero-cta hero-cta-primary" size="lg">
                <a href="#projects">
                  <span className="hero-cta-shine" aria-hidden="true" />
                  View my work <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild className="hero-cta hero-cta-secondary" size="lg" variant="outline">
                <a href="#contact">
                  <span>Let&apos;s talk</span>
                </a>
              </Button>
            </Magnetic>
            <div className="hero-socials" data-sound="social">
              <a
                aria-label="Email Abhilasha"
                className="hero-social"
                href={gmailComposeUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Mail aria-hidden="true" />
              </a>
              <a
                aria-label="Abhilasha on LinkedIn"
                className="hero-social"
                href={contactDetails.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Linkedin aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="hero-stats hero-enter" style={enterDelay(0.5)}>
            {heroContent.stats.map((stat, index) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  <CountUp delay={0.9 + index * 0.15} value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: visualY }}>
          <CaseDeck />
        </motion.div>
      </div>

      <div className="hero-footer hero-enter" style={enterDelay(1.2)}>
        <HeroMarquee items={heroContent.marquee} />
        <a className="hero-scroll" href="#about">
          <span>Scroll</span>
          <span className="hero-scroll-mouse" aria-hidden="true">
            <span />
          </span>
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function PenWrite({
  text,
  delay,
  duration,
  className,
}: {
  text: string;
  delay: number;
  duration: number;
  className?: string;
}) {
  return (
    <span
      className={`hero-write${className ? ` ${className}` : ""}`}
      style={{ "--write-delay": `${delay}s`, "--write-duration": `${duration}s` } as CSSProperties}
    >
      <span className="hero-write-fill">{text}</span>
      <span className="hero-write-outline">{text}</span>
      <span className="hero-write-pen-track">
        <span className="hero-write-pen" />
      </span>
    </span>
  );
}

function CaseDeck() {
  const reduceMotion = useReducedMotion();
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = caseStudies.length;
  const activeStudy = caseStudies[front] ?? caseStudies[0];

  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = window.setInterval(
      () => setFront((current) => (current + 1) % total),
      DECK_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, total]);

  return (
    <div
      className="hero-deck"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-stack">
        {caseStudies.map((study, index) => (
          <DeckCard
            depth={(index - front + total) % total}
            entranceDelay={0.5 + index * 0.12}
            key={study.id}
            number={study.number}
            src={study.artworkPath}
            title={study.title}
          />
        ))}

        <span className="hero-chip hero-chip-location">
          <MapPin aria-hidden="true" /> {heroContent.location}
        </span>
        <span className="hero-chip hero-chip-cases">
          <Sparkles aria-hidden="true" /> {total} selected case studies
        </span>
      </div>

      <div className="hero-deck-caption hero-enter" style={enterDelay(1.3)}>
        <div className="hero-deck-category" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 8 }}
              key={activeStudy.id}
              transition={{ duration: 0.3, ease }}
            >
              {activeStudy.category}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="hero-deck-dots" role="group" aria-label="Choose case study preview">
          {caseStudies.map((study, index) => (
            <button
              aria-label={`Show case study ${study.number}`}
              aria-pressed={index === front}
              className="hero-deck-dot"
              key={study.id}
              onClick={() => setFront(index)}
              type="button"
            >
              {index === front && (
                <motion.span
                  className="hero-deck-dot-fill"
                  layoutId="hero-deck-dot"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeckCard({
  depth,
  entranceDelay,
  number,
  src,
  title,
}: {
  depth: number;
  entranceDelay: number;
  number: string;
  src: string;
  title: string;
}) {
  const previousDepth = useRef(depth);

  const slot = deckSlots[depth] ?? deckSlots[2];
  const sentToBack = previousDepth.current === 0 && depth === deckSlots.length - 1;

  useEffect(() => {
    previousDepth.current = depth;
  }, [depth]);

  const target = sentToBack
    ? {
        x: ["0%", "62%", slot.x],
        y: ["0%", "-4%", slot.y],
        rotate: [-2, 14, slot.rotate],
        scale: [1, 0.95, slot.scale],
        zIndex: [3, 3, slot.zIndex],
        opacity: 1,
      }
    : slot;

  const transition = sentToBack
    ? { duration: 0.9, ease, times: [0, 0.45, 1] }
    : { type: "spring" as const, stiffness: 170, damping: 22 };

  return (
    <motion.a
      animate={target}
      aria-hidden={depth !== 0}
      aria-label={`Case study ${number}: ${title}`}
      className="hero-card"
      data-front={depth === 0}
      href="#projects"
      initial={false}
      style={enterDelay(entranceDelay) as MotionStyle}
      tabIndex={depth === 0 ? 0 : -1}
      transition={transition}
    >
      <img
        alt=""
        className="hero-card-image"
        decoding="async"
        height="900"
        src={src}
        width="1600"
      />
      <span className="hero-card-meta">
        <span>Case {number}</span>
        <ArrowUpRight aria-hidden="true" />
      </span>
      <span className="hero-card-shine" aria-hidden="true" />
    </motion.a>
  );
}

function Magnetic({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.25);
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.35);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="hero-magnetic"
      onPointerLeave={reset}
      onPointerMove={handleMove}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ value, delay }: { value: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const match = /^(\d+)(.*)$/.exec(value);
  const isNumeric = match !== null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match?.[2] ?? "";
  const [display, setDisplay] = useState<number | string>(isNumeric ? 0 : value);

  useEffect(() => {
    if (!isNumeric || !inView) return;
    if (reduceMotion) {
      setDisplay(target);
      return;
    }
    const controls = animate(0, target, {
      delay,
      duration: 1.6,
      ease,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [delay, inView, isNumeric, reduceMotion, target]);

  return (
    <span ref={ref}>
      {display}
      {isNumeric ? suffix : ""}
    </span>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop">
      <span className="hero-blob hero-blob-one" />
      <span className="hero-blob hero-blob-two" />
      <span className="hero-blob hero-blob-three" />
      <span className="hero-grid" />
      <span className="hero-spotlight" />
      <span className="hero-grain" />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Sparkles className={`hero-twinkle hero-twinkle-${index}`} key={index} />
      ))}
    </div>
  );
}

function RotatingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [reduceMotion, words.length]);

  const word = words[index] ?? "";

  return (
    <span className="hero-rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          animate="show"
          aria-hidden="true"
          className="hero-rotator-word"
          exit="exit"
          initial="hidden"
          key={word}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.025 } },
            exit: { transition: { staggerChildren: 0.015 } },
          }}
        >
          {Array.from(word).map((letter, letterIndex) => (
            <motion.span
              className="hero-rotator-letter"
              key={`${letter}-${letterIndex}`}
              variants={{
                hidden: { y: "100%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.4, ease } },
                exit: { y: "-100%", opacity: 0, transition: { duration: 0.25, ease } },
              }}
            >
              {letter === " " ? "\u00a0" : letter}
            </motion.span>
          ))}
          <motion.span
            className="hero-rotator-underline"
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.5, ease, delay: 0.2 } },
              exit: { scaleX: 0, originX: 1, transition: { duration: 0.2 } },
            }}
          />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function HeroMarquee({ items }: { items: readonly string[] }) {
  return (
    <div className="hero-marquee">
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="hero-marquee-track">
        {[0, 1].map((copy) => (
          <div className="hero-marquee-group" key={copy}>
            {items.map((item) => (
              <span className="hero-marquee-item" key={item}>
                {item}
                <Sparkles />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
