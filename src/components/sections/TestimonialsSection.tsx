"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import likeIcon from "../../../public/images/5.png";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TESTIMONIALS = [
  {
    quote:
      "Shuayib was extremely communicative and creative. With very little direction, he created a wonderful design that we approved immediately. He asked thoughtful questions, kept us informed, and delivered exactly what we needed. Highly recommend.",
    name: "JASON BONHAM",
  },
  {
    quote:
      "From the onset, he was highly responsive and genuinely interested in understanding our needs. His dedication was clear throughout, and he always went the extra mile. This has been one of my best experiences, and I am already looking forward to working with him again.",
    name: "MARK MELTON",
  },
  {
    quote:
      "Shuayib did a fantastic job designing our booth and catalog. He was extremely patient through multiple revisions and always responded with great sincerity. I highly recommend him and would absolutely work with him again on future graphic design projects.",
    name: "NITTAMT",
  },
  {
    quote:
      "We hired Shuayib for a trade show booth and cannot say enough about the quality of the design and his work ethic. He was proactive, set up calls to clarify ideas, and understood our brand quickly. Our team feels confident about the upcoming event.",
    name: "NIKI",
  },
] as const;

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const thumbScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [18, -22]
  );
  const thumbScrollRotate = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-6, 6]
  );
  const thumbScrollRotateX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [10, -8]
  );
  const thumbScrollRotateY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-8, 8]
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Client testimonials"
        className="w-full bg-pixiola-bg-white pt-0 pb-20 sm:pb-24 md:pb-28 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="relative">
            <div
              style={{ perspective: 1400, transformStyle: "preserve-3d" }}
              className="grid grid-cols-2 gap-y-[70px] sm:gap-y-20 lg:gap-y-24"
            >
              {TESTIMONIALS.map((testimonial, index) => (
                <motion.article
                  key={testimonial.name}
                  initial={{
                    opacity: 0,
                    y: 24,
                    rotateX: shouldReduceMotion ? 0 : 12,
                    rotateY: shouldReduceMotion ? 0 : index % 2 === 0 ? -8 : 8,
                    z: shouldReduceMotion ? 0 : -55,
                  }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, z: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`relative flex min-h-[300px] flex-col justify-between overflow-visible rounded-[24px] p-4 sm:min-h-[350px] sm:rounded-[30px] sm:p-6 lg:min-h-[390px] lg:rounded-[34px] lg:p-8 ${
                    index === 0 || index === 3
                      ? "bg-[#F2F2F1]"
                      : "bg-white ring-1 ring-inset ring-[#E7E7E5]"
                  }`}
                >
                  {(index === 0 || index === 3) && (
                    <span
                      aria-hidden="true"
                      className={`font-heading pointer-events-none absolute -top-[42px] z-10 text-[104px] leading-[0.8] font-medium tracking-[-0.12em] text-[#D0D0D0] sm:-top-[52px] sm:text-[132px] lg:-top-[62px] lg:text-[158px] ${
                        index === 0 ? "left-0" : "right-0"
                      }`}
                    >
                      {index === 0 ? "“" : "”"}
                    </span>
                  )}

                  <p className="font-heading relative z-10 text-[7.5px] leading-[1.72] font-medium tracking-[0.005em] text-pixiola-text-main uppercase sm:text-[9px] sm:leading-[1.75] lg:text-[12px]">
                    {testimonial.quote}
                  </p>
                  <p className="font-heading relative z-10 mt-6 text-[8px] font-bold tracking-[0.04em] text-pixiola-text-main uppercase sm:text-[10px] lg:text-[12px]">
                    {testimonial.name}
                  </p>
                </motion.article>
              ))}
            </div>

            <motion.div
              aria-hidden="true"
              initial={{
                opacity: 0,
                scale: 0.62,
                rotate: 5,
                rotateX: shouldReduceMotion ? 0 : 14,
                z: shouldReduceMotion ? 0 : -45,
                y: 22,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: 26,
                rotateX: 0,
                z: 0,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 175,
                damping: 14,
                mass: 0.8,
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-[50vw] w-[50vw] max-h-[220px] max-w-[220px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_18px_rgba(0,0,0,0.24)] sm:h-52 sm:w-52 lg:h-56 lg:w-56"
            >
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.86, 1.08, 0.86] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-[20%] rounded-full bg-pixiola-orange/15 blur-2xl"
              />
              <motion.div
                style={{
                  y: thumbScrollY,
                  rotate: thumbScrollRotate,
                  rotateX: thumbScrollRotateX,
                  rotateY: thumbScrollRotateY,
                  transformPerspective: 900,
                  transformStyle: "preserve-3d",
                }}
                className="relative z-10 h-full w-full will-change-transform"
              >
                <motion.div
                  animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-full"
                >
                  <Image
                    src={likeIcon}
                    alt=""
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 208px, 220px"
                    className="h-full w-full scale-x-[-1] object-contain select-none"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
