import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "motion/react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { contactContent, contactDetails, gmailComposeUrl } from "@/lib/portfolio-data";

const scriptWrite: Variants = {
  hidden: { opacity: 0, clipPath: "inset(-20% 100% -20% 0)" },
  show: {
    opacity: 1,
    clipPath: "inset(-20% -5% -20% 0)",
    transition: { duration: 1.4, ease: "easeInOut", delay: 0.6 },
  },
};

const sparkleIn: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -90 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 220, damping: 12, delay: 0.9 },
  },
};

const cardIn: Variants = {
  hidden: { opacity: 0, x: 50, filter: "blur(8px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease, staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const rowIn: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const footerIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
    }
  };

  const rows = [
    {
      href: gmailComposeUrl,
      icon: Mail,
      label: "Email",
      value: contactDetails.email,
      kind: "mail",
      external: true,
    },
    {
      href: `tel:${contactDetails.phone.replaceAll(" ", "")}`,
      icon: Phone,
      label: "Phone",
      value: contactDetails.phone,
      kind: "phone",
    },
    {
      href: contactDetails.linkedin,
      icon: Linkedin,
      label: "LinkedIn",
      value: contactDetails.linkedinDisplay,
      kind: "linkedin",
      external: true,
    },
  ] as const;

  return (
    <section className="contact-section section-band" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="section-inner contact-layout">
        <motion.div
          className="contact-copy"
          data-sound="copy"
          initial="hidden"
          variants={stagger}
          viewport={revealViewport}
          whileInView="show"
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            {contactContent.eyebrow}
          </motion.p>
          <AnimatedHeading
            className="contact-heading"
            highlight={contactContent.heading.highlight}
            lead={contactContent.heading.lead}
          />
          <motion.p className="script-note contact-script" variants={scriptWrite}>
            {contactContent.script}
          </motion.p>
          <motion.span className="contact-sparkle contact-sparkle-one" variants={sparkleIn}>
            <Sparkles aria-hidden="true" />
          </motion.span>
          <motion.span className="contact-sparkle contact-sparkle-two" variants={sparkleIn}>
            <Sparkles aria-hidden="true" />
          </motion.span>
        </motion.div>

        <motion.div
          className="contact-card"
          initial="hidden"
          variants={cardIn}
          viewport={{ once: false, amount: 0.3 }}
          whileInView="show"
        >
          <motion.span className="eyebrow" variants={rowIn}>
            {contactContent.cardEyebrow}
          </motion.span>
          {rows.map(({ href, icon: Icon, label, value, kind, ...rest }) => (
            <motion.div className="contact-row-wrap" key={label} variants={rowIn}>
              <a
                className={`contact-row contact-row-${kind}`}
                href={href}
                {...("external" in rest ? { rel: "noopener noreferrer", target: "_blank" } : {})}
              >
                <span className="contact-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="contact-value">
                  <small>{label}</small>
                  {value}
                </span>
                <ArrowUpRight aria-hidden="true" className="contact-arrow" />
              </a>
              {kind === "mail" ? (
                <button
                  aria-label={
                    copied ? contactContent.copiedLabel : `${contactContent.copyLabel} email`
                  }
                  className={`contact-copy-btn${copied ? " is-copied" : ""}`}
                  onClick={copyEmail}
                  type="button"
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  <span aria-live="polite">
                    {copied ? contactContent.copiedLabel : contactContent.copyLabel}
                  </span>
                </button>
              ) : null}
            </motion.div>
          ))}
          <motion.div variants={rowIn}>
            <Button asChild className="contact-cta" size="lg">
              <a href={gmailComposeUrl} rel="noopener noreferrer" target="_blank">
                {contactContent.cta} <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.footer
        className="portfolio-footer"
        initial="hidden"
        variants={footerIn}
        viewport={{ once: false, amount: 0.5 }}
        whileInView="show"
      >
        <div className="section-inner footer-inner">
          <span>{contactContent.footerTagline}</span>
          <span className="footer-name">{contactContent.footerName}</span>
          <span>{contactContent.copyright}</span>
          <a className="footer-top" href="#home">
            {contactContent.backToTop} <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </motion.footer>
    </section>
  );
}
