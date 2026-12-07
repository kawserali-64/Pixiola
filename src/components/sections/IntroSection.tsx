"use client";

import { MotionConfig, motion } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function IntroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="About Pixiola"
        className="w-full bg-pixiola-bg-white pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="md:ml-[50%]">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="font-heading max-w-[460px] text-[clamp(1.125rem,3.6vw,1.375rem)] leading-[1.24] font-normal tracking-[-0.02em] text-[#666666] uppercase sm:max-w-[520px] sm:text-[clamp(1.2rem,2.2vw,1.5rem)] md:max-w-[460px] lg:max-w-[510px] lg:text-[clamp(1.25rem,1.75vw,1.6875rem)] xl:max-w-[560px]"
            >
              AI HAS MADE DESIGN EASIER FOR EVERYONE. BUT WHEN EVERYONE HAS
              ACCESS TO THE SAME TOOLS, CREATIVITY BECOMES THE COMPETITIVE
              ADVANTAGE. AT PIXIOLA, WE BLEND AI WITH HUMAN CREATIVITY AND
              STRATEGIC THINKING TO HELP AMBITIOUS BRANDS STAND OUT AND GROW.
            </motion.p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
