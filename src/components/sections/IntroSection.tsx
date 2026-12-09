"use client";

import { useRef } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const INTRO_STATEMENT =
  "AI HAS MADE DESIGN EASIER FOR EVERYONE. BUT WHEN EVERYONE HAS ACCESS TO THE SAME TOOLS, CREATIVITY BECOMES THE COMPETITIVE ADVANTAGE. AT PIXIOLA, WE BLEND AI WITH HUMAN CREATIVITY AND STRATEGIC THINKING TO HELP AMBITIOUS BRANDS STAND OUT AND GROW.";

const INTRO_WORDS = INTRO_STATEMENT.split(" ");

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);
  const rotateX = useTransform(progress, [start, end], [38, 0]);
  const z = useTransform(progress, [start, end], [-28, 0]);

  return (
    <motion.span
      style={{ opacity, y, rotateX, z, transformPerspective: 650 }}
      className="inline-block will-change-transform"
    >
      {word}&nbsp;
    </motion.span>
  );
}

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "end 52%"],
  });

  const blockY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [30, -16]
  );
  const blockRotateX = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    shouldReduceMotion ? [0, 0, 0] : [9, 0, -6]
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="About Pixiola"
        className="w-full bg-pixiola-bg-white pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="md:ml-[50%]">
            <motion.p
              style={{
                y: blockY,
                rotateX: blockRotateX,
                transformPerspective: 1200,
                transformOrigin: "center center",
              }}
              className="font-heading max-w-[460px] text-[clamp(1.125rem,3.6vw,1.375rem)] leading-[1.24] font-normal tracking-[-0.02em] text-[#555555] uppercase will-change-transform sm:max-w-[520px] sm:text-[clamp(1.2rem,2.2vw,1.5rem)] md:max-w-[460px] lg:max-w-[510px] lg:text-[clamp(1.25rem,1.75vw,1.6875rem)] xl:max-w-[560px]"
            >
              {shouldReduceMotion
                ? INTRO_STATEMENT
                : INTRO_WORDS.map((word, index) => (
                    <ScrollWord
                      key={`${word}-${index}`}
                      word={word}
                      index={index}
                      total={INTRO_WORDS.length}
                      progress={scrollYProgress}
                    />
                  ))}
            </motion.p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
