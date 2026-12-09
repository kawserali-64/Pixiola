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

const GALLERY_ITEMS = [
  {
    src: "/images/Gemini_Generated_Image_79nb3d79nb3d79nb.jpeg",
    alt: "Minimal black Glowtail business card design",
    position: "col-start-1 row-start-1 md:col-start-1",
    col: 0,
  },
  {
    src: "/images/Gemini_Generated_Image_yanhgfyanhgfyanh.jpeg",
    alt: "Silverbox architecture catalog laid out as an editorial spread",
    position: "col-start-2 row-start-1 md:col-start-3",
    col: 2,
  },
  {
    src: "/images/Gemini_Generated_Image_onmpronmpronmpro.jpeg",
    alt: "Blue and white InfinitTech branded tote bag",
    position: "col-start-1 row-start-2 md:col-start-1",
    col: 0,
  },
  {
    src: "/images/Gemini_Generated_Image_q34ybrq34ybrq34y.jpeg",
    alt: "Restaurant ordering interface displayed on a touchscreen kiosk",
    position: "col-start-2 row-start-2 md:col-start-2",
    col: 1,
  },
  {
    src: "/images/Gemini_Generated_Image_6fk95p6fk95p6fk9.jpeg",
    alt: "FashionLux event banner displayed outside a modern building",
    position: "col-span-2 row-start-3 md:col-span-1 md:col-start-3 md:row-start-2",
    col: 2,
  },
  {
    src: "/images/Gemini_Generated_Image_f7ahfof7ahfof7ah.jpeg",
    alt: "Black fitness campaign banner with bright green graphics",
    position: "col-span-2 row-start-5 md:col-span-1 md:col-start-1 md:row-start-3",
    col: 0,
  },
  {
    src: "/images/Gemini_Generated_Image_d5wcv2d5wcv2d5wc.jpeg",
    alt: "Silverbox fulfillment retractable banner in a bright lobby",
    position: "col-span-2 row-start-4 md:col-span-1 md:col-start-3 md:row-start-3",
    col: 2,
  },
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CreativeGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const col0Y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [30, -30]
  );
  const col1Y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [44, -36]
  );
  const col2Y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [22, -38]
  );
  const colOffsets = [col0Y, col1Y, col2Y] as const;
  const col0RotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [-11, 0, 8]
  );
  const col1RotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [8, 0, -10]
  );
  const col2RotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [-8, 0, 11]
  );
  const colRotations = [col0RotateY, col1RotateY, col2RotateY] as const;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Pixiola creative work gallery"
        className="w-full bg-pixiola-bg-white pb-20 sm:pb-24 md:pb-28 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            {GALLERY_ITEMS.map((item, index) => (
              <motion.div
                key={item.src}
                style={{
                  y: colOffsets[item.col],
                  rotateY: colRotations[item.col],
                  transformPerspective: 1100,
                  transformStyle: "preserve-3d",
                }}
                className={`will-change-transform ${item.position}`}
              >
                <motion.figure
                  initial={{
                    opacity: 0,
                    y: 26,
                    scale: 0.94,
                    rotateX: shouldReduceMotion ? 0 : 12,
                    z: shouldReduceMotion ? 0 : -45,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, z: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.055,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{ transformPerspective: 900 }}
                  className="group relative m-0 aspect-[4/3] overflow-hidden rounded-[18px] bg-pixiola-bg-light shadow-[0_8px_24px_-16px_rgba(8,8,8,0.28)] sm:rounded-[22px] lg:rounded-[28px]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) calc(50vw - 22px), (max-width: 1023px) calc(50vw - 32px), 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
                  />
                </motion.figure>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
