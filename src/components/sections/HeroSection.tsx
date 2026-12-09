"use client";

import { Fragment, useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedOrangeCore from "@/components/AnimatedOrangeCore";

const SERVICES: readonly string[] = [
  "EXHIBITION STAND DESIGN",
  "TRADE SHOW GRAPHICS",
  "3D/2D MOTION DESIGN",
  "BRANDING",
  "DIGITAL MARKETING",
  "UI UX & DEVELOPMENT",
];

const SECOND_ROW_START_INDEX = 3;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedHighlight({
  children,
  delay = 0,
  reducedMotion = false,
}: {
  children: ReactNode;
  delay?: number;
  reducedMotion?: boolean;
}) {
  return (
    <motion.span
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              filter: "blur(8px)",
              backgroundPosition: "100% 50%",
            }
      }
      animate={
        reducedMotion
          ? { backgroundPosition: "50% 50%" }
          : {
              opacity: 1,
              filter: "blur(0px)",
              backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"],
            }
      }
      transition={{
        opacity: { duration: 0.7, delay, ease: EASE_OUT_EXPO },
        filter: { duration: 0.7, delay, ease: EASE_OUT_EXPO },
        backgroundPosition: reducedMotion
          ? { duration: 0 }
          : { duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" },
      }}
      className="inline font-extrabold box-decoration-clone bg-clip-text text-transparent"
      style={{
        backgroundImage:
          "linear-gradient(110deg, #F36B21 0%, #FFB17D 28%, #E85B12 52%, #FF9A5C 74%, #F36B21 100%)",
        backgroundSize: "240% 100%",
      }}
    >
      {children}
    </motion.span>
  );
}

function PixiolaWordmark() {
  return (
    <span
      aria-label="PIXIOLA"
      className="font-heading inline-flex items-center text-[21px] leading-none font-extrabold tracking-[0.04em] text-white uppercase select-none sm:text-[24px] lg:text-[28px] xl:text-[30px]"
    >
      <span aria-hidden="true">PIXI</span>
      <span
        aria-hidden="true"
        className="relative mx-[0.04em] inline-flex items-center justify-center"
      >
        <span className="px-[0.22em] text-transparent">O</span>
        <span className="absolute inset-x-[2%] top-[14%] bottom-[14%] overflow-hidden rounded-[6px] border-[3px] border-white sm:rounded-[7px] sm:border-[3.5px] lg:rounded-[9px] lg:border-[4px]">
          <AnimatedOrangeCore duration={4.2} />
        </span>
      </span>
      <span aria-hidden="true">LA</span>
    </span>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -48]
  );
  const headlineOpacity = useTransform(
    scrollYProgress,
    [0, 0.78],
    shouldReduceMotion ? [1, 1] : [1, 0.2]
  );
  const headlineRotateX = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    shouldReduceMotion ? [0, 0, 0] : [0, -5, -11]
  );
  const bottomY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -18]
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        aria-label="Pixiola Hero"
        className="relative w-full overflow-x-clip bg-pixiola-bg-white pb-4 sm:pb-6 lg:pb-8 [--hero-step:70px] sm:[--hero-step:80px] md:[--hero-step:88px] lg:[--hero-step:96px] xl:[--hero-step:104px]"
      >
        <div className="relative flex min-h-[580px] w-full flex-col sm:min-h-[640px] md:min-h-[680px] lg:min-h-[clamp(620px,85svh,820px)]">
          {/* Black hero surface with organic curved bottom cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-[var(--hero-step)] rounded-br-[28px] bg-pixiola-black sm:rounded-br-[36px] md:rounded-br-[44px] xl:rounded-br-[48px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[calc(var(--hero-step)+2px)] items-stretch"
          >
            <div className="w-[calc(100%-268px)] min-w-[44px] shrink-0 rounded-bl-[28px] bg-pixiola-black sm:w-[calc(100%-304px)] sm:rounded-bl-[36px] md:w-[56%] md:rounded-bl-[44px] lg:w-[calc(50%+68px)] xl:rounded-bl-[48px]" />
            <svg
              viewBox="0 0 100 98"
              preserveAspectRatio="none"
              className="-ml-[2px] h-full w-[52px] shrink-0 text-pixiola-black sm:w-[68px] md:w-[76px] lg:w-[96px] xl:w-[108px]"
            >
              <path
                d="M 0 0 H 100 C 66 0, 54 22, 50 49 C 46 76, 34 98, 0 98 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Foreground hero content */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1640px] flex-1 flex-col justify-between px-5 pt-9 sm:px-8 sm:pt-11 md:px-10 lg:px-14 lg:pt-14 xl:px-16">
            {/* Top-left headline */}
            <motion.div
              style={{
                y: headlineY,
                opacity: headlineOpacity,
                rotateX: headlineRotateX,
                transformPerspective: 1000,
                transformOrigin: "center bottom",
              }}
              className="will-change-transform"
            >
              <motion.h1
                initial={{
                  opacity: 0,
                  y: 18,
                  rotateX: shouldReduceMotion ? 0 : 14,
                  z: shouldReduceMotion ? 0 : -50,
                }}
                animate={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                style={{ transformPerspective: 900, transformOrigin: "center bottom" }}
                className="font-heading text-[clamp(1.65rem,6.4vw,2.4rem)] leading-[1.09] font-semibold tracking-[-0.03em] text-white uppercase sm:text-[clamp(1.95rem,3.9vw,4rem)]"
              >
                <span className="block sm:whitespace-nowrap">
                  WE HELP YOU{" "}
                  <AnimatedHighlight reducedMotion={shouldReduceMotion ?? false}>
                    ATTRACT
                  </AnimatedHighlight>
                </span>
                <span className="block sm:whitespace-nowrap">
                  THE RIGHT{" "}
                  <AnimatedHighlight
                    delay={0.8}
                    reducedMotion={shouldReduceMotion ?? false}
                  >
                    TRADE SHOW BUYERS.
                  </AnimatedHighlight>
                </span>
              </motion.h1>
            </motion.div>

            {/* Intentional clean black negative space */}
            <div className="min-h-[110px] flex-1 sm:min-h-[140px] md:min-h-[160px] lg:min-h-[180px]" />

            {/* Bottom bar: service labels (bottom-left), wordmark & CTA (bottom-right) */}
            <motion.div
              style={{ y: bottomY }}
              className="relative flex flex-col will-change-transform md:flex-row md:items-end md:justify-between"
            >
              {/* Service labels inside lower-left lobe on md+, wrapping cleanly on mobile */}
              <motion.ul
                aria-label="Pixiola services"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.055,
                      delayChildren: 0.18,
                    },
                  },
                }}
                className="flex flex-wrap items-center gap-2 pb-6 md:w-[54%] md:gap-x-1.5 md:gap-y-2 md:pb-8 lg:w-[53%] lg:gap-2.5 lg:pb-9 xl:pb-10"
              >
                {SERVICES.map((label, index) => (
                  <Fragment key={label}>
                    {index === SECOND_ROW_START_INDEX && (
                      <li
                        aria-hidden="true"
                        className="hidden md:block md:h-0 md:basis-full md:-my-1 lg:-my-[5px]"
                      />
                    )}
                    <motion.li
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.45, ease: EASE_OUT_EXPO },
                        },
                      }}
                      className="relative hover:z-10"
                    >
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.07, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 22,
                        }}
                        className="group relative cursor-pointer overflow-hidden rounded-full border border-white/45 px-3 py-1.5 text-[10px] leading-none font-medium tracking-[0.04em] whitespace-nowrap text-white/90 uppercase transition-[border-color,color,box-shadow] duration-300 hover:border-pixiola-orange hover:text-white hover:shadow-[0_6px_22px_rgba(243,107,33,0.38)] focus-visible:border-pixiola-orange focus-visible:text-white focus-visible:shadow-[0_6px_22px_rgba(243,107,33,0.38)] md:px-2.5 md:py-1.5 md:text-[9.5px] lg:px-3.5 lg:py-1.5 lg:text-[11px] xl:px-4 xl:py-2 xl:text-[12px]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#F36B21_0%,#E85B12_52%,#FF9A5C_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                        <span className="relative z-10">{label}</span>
                      </motion.button>
                    </motion.li>
                  </Fragment>
                ))}
              </motion.ul>

              {/* Right side: wordmark above plateau + CTA inside white cutout */}
              <div className="flex flex-col items-end">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.25,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="pb-5 sm:pb-6 lg:pb-7"
                >
                  <PixiolaWordmark />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.32,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex h-[var(--hero-step)] items-center justify-end"
                >
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full bg-pixiola-black py-1.5 pr-1.5 pl-5 text-[11px] font-medium tracking-[0.04em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:bg-pixiola-dark sm:gap-4 sm:pl-6 sm:text-xs md:gap-3.5 md:pl-5 md:text-[11px] lg:gap-5 lg:py-1.5 lg:pr-1.5 lg:pl-6 lg:text-[12.5px] xl:gap-5 xl:py-2 xl:pr-2 xl:pl-7 xl:text-[13px]"
                  >
                    <span>CONTACT US NOW</span>
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-white sm:h-10 sm:w-10 md:h-9 md:w-9 lg:h-10 lg:w-10 xl:h-11 xl:w-11"
                    >
                      <AnimatedOrangeCore duration={3.6} />
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 lg:h-[18px] lg:w-[18px]" />
                    </span>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
