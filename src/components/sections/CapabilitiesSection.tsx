"use client";

import Image from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import waveImg from "../../../public/images/capabilities-wave.png";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const WAVE_SLOTS = ["slot-1", "slot-2", "slot-3", "slot-4"] as const;
const SERVICE_PHRASES = [
  "DESIGN,",
  "2D/3D MOTION DESIGN.",
  "WEB DEVELOPMENT,",
  "DIGITAL MARKETING,",
  "SEO.",
] as const;

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [serviceIndex, setServiceIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const waveScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-46, 46]
  );
  const waveRotateX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [8, -8]
  );
  const waveRotateY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-7, 7]
  );
  const waveScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.96, 1.04]
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setServiceIndex((currentIndex) => (currentIndex + 1) % SERVICE_PHRASES.length);
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Full-Service Creative Capabilities"
        className="relative w-full overflow-x-clip bg-pixiola-bg-white pb-6 sm:pb-8 lg:pb-10 [--cap-step:64px] sm:[--cap-step:76px] md:[--cap-step:88px] lg:[--cap-step:98px] xl:[--cap-step:108px]"
      >
        <div className="relative flex min-h-[460px] w-full flex-col justify-center overflow-hidden sm:min-h-[500px] md:min-h-[540px] lg:min-h-[600px] xl:min-h-[640px]">
          {/* Black background surface with mirrored organic bottom-left cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-[var(--cap-step)] rounded-bl-[28px] bg-pixiola-black sm:rounded-bl-[36px] md:rounded-bl-[44px] xl:rounded-bl-[52px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[calc(var(--cap-step)+2px)] items-stretch justify-end"
          >
            <svg
              viewBox="0 0 100 98"
              preserveAspectRatio="none"
              className="-mr-[2px] h-full w-[56px] shrink-0 text-pixiola-black sm:w-[72px] md:w-[88px] lg:w-[104px] xl:w-[116px]"
            >
              <path
                d="M 100 0 H 0 C 34 0, 46 22, 50 49 C 54 76, 66 98, 100 98 Z"
                fill="currentColor"
              />
            </svg>
            <div className="w-[74%] shrink-0 rounded-br-[28px] bg-pixiola-black sm:w-[75%] sm:rounded-br-[36px] md:w-[74%] md:rounded-br-[44px] lg:w-[75%] xl:rounded-br-[52px]" />
          </div>

          {/* Flowing 3D glossy black liquid ribbon extending seamlessly into the lower-right lobe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[74%] overflow-hidden rounded-br-[28px] sm:w-[75%] sm:rounded-br-[36px] md:w-[74%] md:rounded-br-[44px] lg:w-[75%] xl:rounded-br-[52px]"
          >
            {/* Fixed-size centered rotation stage tilted from top-right down to bottom */}
            <motion.div
              style={{
                y: waveScrollY,
                rotateX: waveRotateX,
                rotateY: waveRotateY,
                scale: waveScale,
                transformPerspective: 1000,
                transformStyle: "preserve-3d",
              }}
              className="absolute top-1/2 left-[64%] h-[740px] w-[740px] -translate-x-1/2 -translate-y-1/2 -rotate-[55deg] will-change-transform sm:left-[58%] sm:h-[860px] sm:w-[860px] md:left-[55%] md:h-[960px] md:w-[960px] lg:left-[54%] lg:h-[1080px] lg:w-[1080px]"
            >
              <motion.div
                animate={{
                  y: [-5, 5, -5],
                  scaleY: [1, 1.03, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-full w-full will-change-transform"
              >
                <motion.div
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 16,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 -left-full flex w-[400%] items-center will-change-transform"
                >
                  {WAVE_SLOTS.map((slotId) => (
                    <div key={slotId} className="relative h-full w-1/4 shrink-0">
                      <div
                        className="relative -left-[12%] h-full w-[124%]"
                        style={{
                          WebkitMaskImage:
                            "linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)",
                          maskImage:
                            "linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)",
                        }}
                      >
                        <Image
                          src={waveImg}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 900px, 1200px"
                          className="object-cover select-none"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Soft left-edge fade only behind text column */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-pixiola-black via-pixiola-black/60 to-transparent md:w-[20%]" />
          </div>

          {/* Foreground copy on left side */}
          <div className="relative z-10 mx-auto w-full max-w-[1640px] px-5 pt-14 pb-[calc(var(--cap-step)+2.75rem)] sm:px-8 sm:pt-16 sm:pb-[calc(var(--cap-step)+3.25rem)] md:px-10 md:py-20 lg:px-14 xl:px-16">
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="font-heading max-w-[420px] text-[clamp(1.125rem,3.6vw,1.375rem)] leading-[1.24] font-normal tracking-[-0.02em] text-pixiola-text-light uppercase sm:max-w-[480px] sm:text-[clamp(1.2rem,2.1vw,1.5rem)] lg:max-w-[520px] lg:text-[clamp(1.25rem,1.75vw,1.6875rem)] xl:max-w-[560px]"
            >
              BEYOND TRADE SHOW GRAPHICS, WE HELP YOUR BUSINESS GROW THROUGH
              BRANDING
              {prefersReducedMotion ? (
                <span aria-hidden="true" className="mt-1 block">
                  DESIGN, 2D/3D MOTION DESIGN. WEB DEVELOPMENT, DIGITAL
                  MARKETING, SEO.
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="relative mt-1 block h-[1.24em] overflow-hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={SERVICE_PHRASES[serviceIndex]}
                      initial={{ opacity: 0, y: "110%" }}
                      animate={{ opacity: 1, y: "0%" }}
                      exit={{ opacity: 0, y: "-110%" }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 block whitespace-nowrap"
                    >
                      {SERVICE_PHRASES[serviceIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              )}
              <span className="sr-only">
                {" "}
                DESIGN, 2D/3D MOTION DESIGN. WEB DEVELOPMENT, DIGITAL
                MARKETING, SEO.
              </span>
            </motion.p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
