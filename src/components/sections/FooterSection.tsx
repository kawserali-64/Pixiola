"use client";

import { useRef } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

const FOOTER_SPACING =
  "mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16";

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const curtainY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-36, 0]
  );
  const wordmarkScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.92, 1]
  );
  const wordmarkZ = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-75, 0]
  );
  const orbitRotate = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-18, 24]
  );
  const orbitScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.9, 1.08]
  );
  const orbitRotateX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-38, 12]
  );
  const orbitRotateY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-10, 22]
  );

  return (
    <MotionConfig reducedMotion="user">
      <footer ref={footerRef} className="w-full overflow-hidden">
        <div className="relative flex min-h-[170px] items-end overflow-hidden bg-[linear-gradient(180deg,#170905_0%,#6E260F_38%,#C94D19_72%,#F36B21_100%)] sm:min-h-[230px] md:min-h-[290px]">
          <motion.div
            aria-hidden="true"
            style={{
              rotate: orbitRotate,
              rotateX: orbitRotateX,
              rotateY: orbitRotateY,
              scale: orbitScale,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-none absolute -top-20 right-[8%] h-40 w-40 rounded-full border border-black/15 sm:-top-28 sm:h-56 sm:w-56 md:-top-36 md:h-72 md:w-72"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[calc(8%+2.25rem)] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-pixiola-orange shadow-[0_0_24px_8px_rgba(243,107,33,0.35)]"
          />

          <motion.div
            style={{
              y: curtainY,
              z: wordmarkZ,
              scale: wordmarkScale,
              transformPerspective: 1100,
            }}
            className={`${FOOTER_SPACING} relative z-10 flex items-end justify-between gap-4 pb-4 will-change-transform sm:pb-6`}
          >
            <a
              href="#top"
              aria-label="Pixiola — back to top"
              className="block font-heading text-[clamp(3.5rem,21vw,19rem)] leading-[0.78] font-extrabold tracking-[-0.055em] text-pixiola-black uppercase transition-transform duration-500 hover:translate-y-[-3px]"
            >
              PIXIOLA
            </a>
            <span className="mb-1 hidden text-[9px] font-semibold tracking-[0.16em] text-pixiola-black/70 uppercase sm:block md:text-[10px]">
              STAND OUT. BE REMEMBERED.
            </span>
          </motion.div>
        </div>

        <div className="bg-pixiola-orange">
          <div
            className={`${FOOTER_SPACING} flex flex-col gap-3 py-4 text-[9px] font-semibold tracking-[0.1em] text-pixiola-black/70 uppercase sm:flex-row sm:items-center sm:justify-between`}
          >
            <p>© PIXIOLA. ALL RIGHTS RESERVED.</p>
            <a
              href="#top"
              className="group inline-flex w-fit items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pixiola-black"
            >
              BACK TO TOP
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
