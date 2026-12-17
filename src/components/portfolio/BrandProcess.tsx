import { motion, type Variants } from "motion/react";
import { Maximize2 } from "lucide-react";

import {
  AnimatedHeading,
  ease,
  fadeUp,
  revealViewport,
  stagger,
} from "@/components/portfolio/motion-primitives";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { processContent } from "@/lib/portfolio-data";

const frameIn: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } },
};

const { image } = processContent;

function ProcessImage({ className }: { className: string }) {
  return (
    <img
      alt={image.alt}
      className={className}
      decoding="async"
      height={image.height}
      loading="lazy"
      src={image.src}
      width={image.width}
    />
  );
}

/** "How I build brand growth" infographic section; tapping the graphic opens it full screen. */
export function BrandProcess() {
  return (
    <section className="process-section section-band" id="process">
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
              {processContent.eyebrow}
            </motion.p>
            <AnimatedHeading
              highlight={processContent.heading.highlight}
              lead={processContent.heading.lead}
            />
          </div>
          <motion.p className="section-intro section-heading-aside" variants={fadeUp}>
            {processContent.intro}
          </motion.p>
        </motion.div>

        <Dialog>
          <motion.div
            className="process-frame"
            initial="hidden"
            variants={frameIn}
            viewport={{ once: false, amount: 0.25 }}
            whileInView="show"
          >
            <DialogTrigger asChild>
              <button className="process-zoom-trigger" type="button">
                <ProcessImage className="process-image" />
                <span className="process-hint">
                  <Maximize2 /> {processContent.zoomLabel}
                </span>
              </button>
            </DialogTrigger>
          </motion.div>
          <DialogContent className="process-dialog-content">
            <DialogTitle className="sr-only">{processContent.eyebrow}</DialogTitle>
            <div className="process-dialog-scroll">
              <ProcessImage className="process-dialog-image" />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
