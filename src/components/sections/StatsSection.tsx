"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import statsGlobeImg from "../../../public/images/stats-globe.png";
import statsHandImg from "../../../public/images/stats-hand.png";
import statsStarImg from "../../../public/images/stats-star.png";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedStatValue({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    decimals > 0 ? target.toFixed(decimals) : String(target)
  );

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;

    const controls = animate(0, target, {
      duration: 1.35,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        setDisplay(
          decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest))
        );
      },
    });
    return () => controls.stop();
  }, [decimals, isInView, shouldReduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const TUFT_BUTTONS: readonly { cx: number; cy: number }[] = [
  { cx: 120, cy: 62 },
  { cx: 160, cy: 52 },
  { cx: 200, cy: 62 },
  { cx: 100, cy: 92 },
  { cx: 140, cy: 86 },
  { cx: 180, cy: 86 },
  { cx: 220, cy: 92 },
  { cx: 120, cy: 118 },
  { cx: 160, cy: 114 },
  { cx: 200, cy: 118 },
];

function ChesterfieldSofa() {
  return (
    <svg
      viewBox="0 0 320 230"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.16)]"
    >
      <defs>
        <radialGradient id="sofaBackGrad" cx="48%" cy="22%" r="72%">
          <stop offset="0%" stopColor="#434347" />
          <stop offset="45%" stopColor="#1D1D20" />
          <stop offset="100%" stopColor="#080809" />
        </radialGradient>
        <linearGradient id="sofaArmLeftGrad" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#4A4A4F" />
          <stop offset="42%" stopColor="#1E1E21" />
          <stop offset="100%" stopColor="#070708" />
        </linearGradient>
        <linearGradient id="sofaArmRightGrad" x1="100%" y1="0%" x2="0%" y2="85%">
          <stop offset="0%" stopColor="#4A4A4F" />
          <stop offset="42%" stopColor="#1E1E21" />
          <stop offset="100%" stopColor="#070708" />
        </linearGradient>
        <radialGradient id="sofaSeatGrad" cx="50%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#3B3B3F" />
          <stop offset="55%" stopColor="#171719" />
          <stop offset="100%" stopColor="#060607" />
        </radialGradient>
        <linearGradient id="sofaBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#262629" />
          <stop offset="100%" stopColor="#08080A" />
        </linearGradient>
        <radialGradient id="tuftShadow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#030304" />
          <stop offset="65%" stopColor="#121214" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#2C2C30" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer arched Chesterfield backrest */}
      <path
        d="M52 130 C44 68, 86 14, 160 14 C234 14, 276 68, 268 130 L246 154 L74 154 Z"
        fill="url(#sofaBackGrad)"
      />

      {/* Subtle leather highlight along top arch */}
      <path
        d="M68 92 C76 44, 112 20, 160 20 C208 20, 244 44, 252 92"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Diamond tufting crease lines */}
      <g stroke="rgba(0,0,0,0.65)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M120 62 L160 52 L200 62" />
        <path d="M120 62 L100 92 L120 118 L140 86 Z" />
        <path d="M160 52 L140 86 L160 114 L180 86 Z" />
        <path d="M200 62 L180 86 L200 118 L220 92 Z" />
        <path d="M100 92 L78 118 M220 92 L242 118" />
        <path d="M140 86 L120 62 M180 86 L200 62" />
      </g>

      {/* Soft sheen ribs on diamond puffs */}
      <g stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M132 69 C140 66, 148 68, 152 73" />
        <path d="M168 73 C174 68, 182 66, 188 69" />
        <path d="M112 96 C118 93, 126 94, 130 98" />
        <path d="M150 96 C158 93, 164 93, 170 96" />
        <path d="M190 98 C194 94, 202 93, 208 96" />
      </g>

      {/* Recessed tuft buttons */}
      {TUFT_BUTTONS.map((btn, idx) => (
        <g key={idx}>
          <circle cx={btn.cx} cy={btn.cy} r="9" fill="url(#tuftShadow)" />
          <circle cx={btn.cx} cy={btn.cy} r="3.4" fill="#171719" />
          <circle
            cx={btn.cx - 0.8}
            cy={btn.cy - 0.8}
            r="1.3"
            fill="rgba(255,255,255,0.28)"
          />
        </g>
      ))}

      {/* Left rolled Chesterfield armrest */}
      <path
        d="M54 96 C26 96, 12 118, 16 146 C19 166, 28 192, 34 222 L82 222 L86 142 C86 116, 74 96, 54 96 Z"
        fill="url(#sofaArmLeftGrad)"
      />
      <ellipse cx="44" cy="130" rx="22" ry="26" fill="url(#sofaArmLeftGrad)" />
      <path
        d="M27 126 C28 110, 42 103, 56 108"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse
        cx="43"
        cy="131"
        rx="13"
        ry="16"
        stroke="rgba(0,0,0,0.55)"
        strokeWidth="2"
      />

      {/* Right rolled Chesterfield armrest */}
      <path
        d="M266 96 C294 96, 308 118, 304 146 C301 166, 292 192, 286 222 L238 222 L234 142 C234 116, 246 96, 266 96 Z"
        fill="url(#sofaArmRightGrad)"
      />
      <ellipse cx="276" cy="130" rx="22" ry="26" fill="url(#sofaArmRightGrad)" />
      <path
        d="M293 126 C292 110, 278 103, 264 108"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse
        cx="277"
        cy="131"
        rx="13"
        ry="16"
        stroke="rgba(0,0,0,0.55)"
        strokeWidth="2"
      />

      {/* Plush contoured seat cushion */}
      <path
        d="M74 150 C78 134, 242 134, 246 150 L252 184 C252 194, 240 200, 160 200 C80 200, 68 194, 68 184 Z"
        fill="url(#sofaSeatGrad)"
      />
      <path
        d="M84 146 C118 140, 202 140, 236 146"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Lower front apron */}
      <path
        d="M66 190 C90 200, 230 200, 254 190 L256 226 L64 226 Z"
        fill="url(#sofaBaseGrad)"
      />
      <path
        d="M72 195 C110 203, 210 203, 248 195"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const leftCardY = useTransform(
    smoothProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, -12]
  );
  const rightTopY = useTransform(
    smoothProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [20, -12]
  );
  const rightBottomY = useTransform(
    smoothProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [8, -16]
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Pixiola Statistics"
        className="w-full bg-pixiola-bg-white pb-20 sm:pb-24 md:pb-28 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div
            style={{ perspective: 1400, transformStyle: "preserve-3d" }}
            className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12 md:grid-rows-2 lg:gap-6"
          >
            {/* Card 1: 4.9/5 Fiverr Reviews (tall left card) */}
            <motion.article
              style={{ y: leftCardY }}
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : -38,
                scale: shouldReduceMotion ? 1 : 0.95,
                rotateX: shouldReduceMotion ? 0 : 8,
                rotateY: shouldReduceMotion ? 0 : -14,
                z: shouldReduceMotion ? 0 : -90,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                z: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 115,
                damping: 21,
                mass: 0.85,
              }}
              className="group flex flex-col justify-between rounded-[26px] bg-[#F4F4F3] p-4 will-change-transform sm:p-5 md:col-span-4 md:row-span-2 lg:rounded-[30px] lg:p-6"
            >
              {/* Inner white frame holding 3D hand + spinning golden star */}
              <div className="flex flex-1 items-center justify-center rounded-[20px] bg-white px-4 py-6 sm:py-8 lg:rounded-[22px]">
                <div className="relative aspect-square w-[195px] sm:w-[220px] md:w-[195px] lg:w-[240px] xl:w-[265px]">
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 22,
                      scale: shouldReduceMotion ? 1 : 0.86,
                      rotateX: shouldReduceMotion ? 0 : 12,
                      z: shouldReduceMotion ? 0 : -50,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotateX: 0,
                      z: 0,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 105,
                      damping: 18,
                      delay: 0.16,
                    }}
                    style={{ transformPerspective: 900 }}
                    className="pointer-events-none absolute inset-x-0 bottom-[9%]"
                  >
                    <Image
                      src={statsHandImg}
                      alt="3D hand holding a golden star"
                      sizes="(max-width: 639px) 195px, (max-width: 767px) 220px, (max-width: 1023px) 195px, (max-width: 1279px) 240px, 265px"
                      className="h-auto w-full object-contain select-none"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute top-[14%] left-[32%] w-[52%]">
                    <motion.div
                      animate={{ rotate: 360, y: [0, -4, 0] }}
                      transition={{
                        rotate: {
                          duration: 7,
                          repeat: Infinity,
                          ease: "linear",
                        },
                        y: {
                          duration: 2.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                      className="h-auto w-full"
                    >
                      <Image
                        src={statsStarImg}
                        alt=""
                        sizes="(max-width: 639px) 102px, (max-width: 767px) 115px, (max-width: 1023px) 102px, (max-width: 1279px) 125px, 138px"
                        className="h-auto w-full object-contain drop-shadow-[0_12px_16px_rgba(200,115,20,0.24)] select-none"
                      />
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Metric text */}
              <div className="px-2 pt-5 pb-1 sm:pt-6">
                <p className="font-heading text-[clamp(2.25rem,3.6vw,3.35rem)] leading-none font-light tracking-[-0.03em] text-pixiola-text-main">
                  <AnimatedStatValue target={4.9} decimals={1} suffix="/5" />
                </p>
                <p className="mt-2.5 text-[10px] font-medium tracking-[0.02em] text-[#4A4A4A] uppercase sm:text-[11px]">
                  700+ FIVERR REVIEWS
                </p>
              </div>
            </motion.article>

            {/* Card 2: 1000+ International Projects Completed */}
            <motion.article
              style={{ y: rightTopY }}
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : 52,
                scale: shouldReduceMotion ? 1 : 0.94,
                rotateX: shouldReduceMotion ? 0 : -6,
                rotateY: shouldReduceMotion ? 0 : 14,
                z: shouldReduceMotion ? 0 : -100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                z: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 20,
                mass: 0.85,
                delay: 0.12,
              }}
              className="relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#F4F4F3] p-6 will-change-transform sm:min-h-[215px] sm:p-8 md:col-span-8 md:min-h-[220px] lg:min-h-[245px] lg:rounded-[30px] lg:p-10 xl:min-h-[265px]"
            >
              <div className="relative z-10 max-w-[52%]">
                <p className="font-heading text-[clamp(2.25rem,3.6vw,3.35rem)] leading-none font-light tracking-[-0.03em] text-pixiola-text-main">
                  <AnimatedStatValue target={1000} suffix="+" />
                </p>
                <p className="mt-2.5 text-[10px] font-medium tracking-[0.02em] text-[#4A4A4A] uppercase sm:text-[11px]">
                  INTERNATIONAL PROJECTS COMPLETED
                </p>
              </div>

              {/* Rotating 3D black & chrome globe — oversized and half-cropped on the right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[4%] -right-[16%] aspect-square w-[250px] sm:top-[4%] sm:-right-[10%] sm:w-[330px] md:-right-[13%] md:w-[350px] lg:top-[3%] lg:-right-[9%] lg:w-[420px] xl:top-[3%] xl:-right-[7%] xl:w-[470px]"
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: shouldReduceMotion ? 1 : 0.84,
                    rotateY: shouldReduceMotion ? 0 : 20,
                    z: shouldReduceMotion ? 0 : -55,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    z: 0,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 19,
                    delay: 0.2,
                  }}
                  style={{ transformPerspective: 900 }}
                  className="h-full w-full"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 42,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="h-full w-full"
                  >
                    <Image
                      src={statsGlobeImg}
                      alt=""
                      sizes="(max-width: 639px) 250px, (max-width: 767px) 330px, (max-width: 1023px) 350px, (max-width: 1279px) 420px, 470px"
                      className="h-full w-full object-contain drop-shadow-[0_12px_26px_rgba(0,0,0,0.18)] select-none"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.article>

            {/* Card 3: 8+ Years of Experience */}
            <motion.article
              style={{ y: rightBottomY }}
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : 56,
                scale: shouldReduceMotion ? 1 : 0.94,
                rotateX: shouldReduceMotion ? 0 : 8,
                rotateY: shouldReduceMotion ? 0 : -13,
                z: shouldReduceMotion ? 0 : -90,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                z: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 105,
                damping: 19,
                mass: 0.85,
                delay: 0.24,
              }}
              className="group relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#F4F4F3] p-6 will-change-transform sm:min-h-[215px] sm:p-8 md:col-span-8 md:min-h-[220px] lg:min-h-[245px] lg:rounded-[30px] lg:p-10 xl:min-h-[265px]"
            >
              <div className="relative z-10 max-w-[55%]">
                <p className="font-heading text-[clamp(2.25rem,3.6vw,3.35rem)] leading-none font-light tracking-[-0.03em] text-pixiola-text-main">
                  <AnimatedStatValue target={8} suffix="+" />
                </p>
                <p className="mt-2.5 text-[10px] font-medium tracking-[0.02em] text-[#4A4A4A] uppercase sm:text-[11px]">
                  YEARS OF EXPERIENCE
                </p>
              </div>

              {/* Animated 3D Chesterfield tufted leather armchair */}
              <motion.div
                aria-hidden="true"
                initial={{
                  opacity: 0,
                  y: 22,
                  scale: 0.9,
                  rotateX: shouldReduceMotion ? 0 : 16,
                  rotateY: shouldReduceMotion ? 0 : -14,
                  z: shouldReduceMotion ? 0 : -55,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotateX: 0,
                  rotateY: 0,
                  z: 0,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 105,
                  damping: 18,
                  delay: 0.3,
                }}
                style={{ transformPerspective: 900 }}
                className="pointer-events-none absolute -right-[2%] -bottom-[6%] w-[185px] sm:right-[1%] sm:-bottom-[6%] sm:w-[235px] md:right-[1%] md:-bottom-[6%] md:w-[245px] lg:right-[3%] lg:-bottom-[7%] lg:w-[295px] xl:right-[4%] xl:-bottom-[7%] xl:w-[325px]"
              >
                <motion.div
                  animate={{ y: [0, -6, 0], scale: [1, 1.018, 1] }}
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]"
                >
                  <ChesterfieldSofa />
                </motion.div>
              </motion.div>
            </motion.article>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
