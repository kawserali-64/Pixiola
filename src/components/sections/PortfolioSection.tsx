"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  src: string;
}

const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    id: "es-advantage",
    title: "ES ADVANTAGE",
    category: "EXHIBITION BOOTH & DISPLAY",
    src: "/DesignImages/1.png",
  },
  {
    id: "bayley-smartlot",
    title: "BAYLEY SMARTLOT",
    category: "TRADE SHOW BACKDROP",
    src: "/DesignImages/2 (1).png",
  },
  {
    id: "vhr",
    title: "VHR",
    category: "MODULAR CORNER STAND",
    src: "/DesignImages/3 (3).png",
  },
  {
    id: "jamison",
    title: "JAMISON",
    category: "LARGE-FORMAT GRAPHICS",
    src: "/DesignImages/4 (3).jpg",
  },
  {
    id: "silverbox",
    title: "SILVERBOX",
    category: "CURVED TENSION DISPLAY",
    src: "/DesignImages/5 (3).jpg",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTO_ADVANCE_MS = 3400;
const INTERACTION_COOLDOWN_MS = 5500;

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(2); // Start centered on VHR so 2 cards flank each side
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({
    rx: 0,
    ry: 0,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 45%"],
  });
  const stageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0.92, 1]
  );
  const stageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [40, 0]
  );
  const stageRotateX = useTransform(
    scrollYProgress,
    [0, 0.58, 1],
    shouldReduceMotion ? [0, 0, 0] : [9, 0, -5]
  );

  const directionRef = useRef<1 | -1>(1);
  const lastManualInteractionRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const total = PORTFOLIO_ITEMS.length;

  const markManualInteraction = useCallback(() => {
    lastManualInteractionRef.current = Date.now();
  }, []);

  const stepTo = useCallback(
    (nextIndex: number) => {
      markManualInteraction();
      setActiveIndex(((nextIndex % total) + total) % total);
      setTilt({ rx: 0, ry: 0 });
    },
    [markManualInteraction, total]
  );

  const stepBy = useCallback(
    (delta: 1 | -1) => {
      markManualInteraction();
      directionRef.current = delta;
      setActiveIndex((prev) => (((prev + delta) % total) + total) % total);
      setTilt({ rx: 0, ry: 0 });
    },
    [markManualInteraction, total]
  );

  // Smooth ping-pong auto-scroll (left <-> right) pausing on hover, lightbox, or recent manual input
  useEffect(() => {
    if (shouldReduceMotion || isHovered || lightboxIndex !== null) return;

    const timer = window.setInterval(() => {
      if (Date.now() - lastManualInteractionRef.current < INTERACTION_COOLDOWN_MS) {
        return;
      }
      setActiveIndex((prev) => {
        if (prev >= total - 1) directionRef.current = -1;
        else if (prev <= 0) directionRef.current = 1;
        return prev + directionRef.current;
      });
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, lightboxIndex, shouldReduceMotion, total]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      else if (e.key === "ArrowRight")
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
      else if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, total]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  };

  const activeItem = PORTFOLIO_ITEMS[activeIndex];
  const lightboxItem =
    lightboxIndex !== null ? PORTFOLIO_ITEMS[lightboxIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Pixiola Portfolio Showcase"
        className="w-full overflow-x-clip bg-pixiola-bg-white pb-20 sm:pb-24 md:pb-28 lg:pb-32"
      >
        {/* Header & controls */}
        <div className="mx-auto mb-8 flex w-full max-w-[1640px] flex-wrap items-end justify-between gap-4 px-5 sm:mb-10 sm:px-8 md:px-10 lg:mb-12 lg:px-14 xl:px-16">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-pixiola-orange"
              />
              <span className="text-[11px] font-semibold tracking-[0.12em] text-pixiola-text-muted uppercase">
                SELECTED WORK
              </span>
            </div>
            <h2 className="font-heading mt-2 text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.1] font-normal tracking-[-0.03em] text-pixiola-text-main uppercase">
              TRADE SHOWS &amp; EXHIBITION STANDS
            </h2>
          </div>

          {/* Right controls: counter + prev/next buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="font-heading text-xs font-medium tracking-[0.06em] text-pixiola-text-muted tabular-nums sm:text-sm">
              <span className="text-pixiola-text-main">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(total).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous project"
                className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-pixiola-border bg-white text-pixiola-text-main transition-all duration-200 hover:border-pixiola-orange hover:bg-pixiola-orange hover:text-pixiola-black focus-visible:border-pixiola-orange focus-visible:bg-pixiola-orange focus-visible:text-pixiola-black active:scale-95 sm:h-11 sm:w-11"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next project"
                className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-pixiola-black bg-pixiola-black text-white transition-all duration-200 hover:border-pixiola-orange hover:bg-pixiola-orange hover:text-pixiola-black focus-visible:border-pixiola-orange focus-visible:bg-pixiola-orange focus-visible:text-pixiola-black active:scale-95 sm:h-11 sm:w-11"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 3D Coverflow Stage */}
        <motion.div
          role="region"
          aria-roledescription="carousel"
          aria-label="Exhibition stand designs"
          tabIndex={0}
          style={{
            scale: stageScale,
            y: stageY,
            rotateX: stageRotateX,
            transformPerspective: 1300,
            transformOrigin: "center center",
          }}
          onKeyDown={handleStageKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setTilt({ rx: 0, ry: 0 });
          }}
          className="relative mx-auto w-full max-w-[1760px] px-2 outline-none will-change-transform select-none sm:px-6"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragStart={() => {
              isDraggingRef.current = true;
              markManualInteraction();
            }}
            onDragEnd={(_event, info) => {
              if (info.offset.x < -42 || info.velocity.x < -300) {
                stepBy(1);
              } else if (info.offset.x > 42 || info.velocity.x > 300) {
                stepBy(-1);
              }
              window.setTimeout(() => {
                isDraggingRef.current = false;
              }, 80);
            }}
            className="relative flex h-[310px] w-full cursor-grab items-center justify-center overflow-visible touch-pan-y active:cursor-grabbing sm:h-[400px] md:h-[440px] lg:h-[500px] xl:h-[540px]"
            style={{ perspective: 1450 }}
          >
            {PORTFOLIO_ITEMS.map((item, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;

              // 3D Coverflow positioning & depth math
              const xPercent =
                offset === 0
                  ? 0
                  : offset > 0
                    ? offset === 1
                      ? 62
                      : 112
                    : offset === -1
                      ? -62
                      : -112;

              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
              const rotateY = isCenter
                ? tilt.ry
                : offset > 0
                  ? absOffset === 1
                    ? -22
                    : -34
                  : absOffset === 1
                    ? 22
                    : 34;
              const rotateX = isCenter ? tilt.rx : 0;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.42;
              const zIndex = 30 - absOffset * 10;

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={{
                    x: `${xPercent}%`,
                    scale,
                    rotateY,
                    rotateX,
                    opacity,
                    z: isCenter ? 0 : -absOffset * 90,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  onClick={() => {
                    if (isDraggingRef.current) return;
                    if (!isCenter) {
                      stepTo(index);
                    }
                  }}
                  onMouseMove={(e) => {
                    if (!isCenter || shouldReduceMotion) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width - 0.5;
                    const py = (e.clientY - rect.top) / rect.height - 0.5;
                    setTilt({ rx: -py * 5, ry: px * 6 });
                  }}
                  onMouseLeave={() => {
                    if (isCenter) setTilt({ rx: 0, ry: 0 });
                  }}
                  className={`absolute flex w-[80vw] max-w-[340px] flex-col items-center sm:w-[58vw] sm:max-w-[490px] md:w-[50vw] md:max-w-[540px] lg:w-[44vw] lg:max-w-[630px] xl:max-w-[680px] ${
                    isCenter ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  {/* Card image container */}
                  <div
                    className={`group relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#F4F4F3] transition-shadow duration-500 lg:rounded-[24px] ${
                      isCenter
                        ? "ring-1 ring-black/8 shadow-[0_32px_68px_-18px_rgba(8,8,8,0.28)]"
                        : "ring-1 ring-black/5 shadow-[0_18px_36px_-14px_rgba(8,8,8,0.14)]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={`${item.title} — ${item.category}`}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 58vw, 680px"
                      className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Subtle dark veil on side cards so the center card commands focus */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-500 ${
                        isCenter ? "opacity-0" : "opacity-15"
                      }`}
                    />

                    {/* Expand button on active center card */}
                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(index);
                        }}
                        aria-label={`Inspect ${item.title} full screen`}
                        className="absolute right-3.5 bottom-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pixiola-black/80 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 hover:bg-pixiola-orange focus-visible:opacity-100 sm:right-4 sm:bottom-4 sm:h-10 sm:w-10"
                      >
                        <Expand className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Clean caption directly below card matching reference screenshot */}
                  <div className="mt-4 flex flex-col items-center text-center sm:mt-5">
                    <span
                      className={`font-heading text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-300 sm:text-[13px] ${
                        isCenter
                          ? "text-pixiola-text-main"
                          : "text-pixiola-text-muted"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`mt-1 text-[10px] tracking-[0.08em] uppercase transition-opacity duration-300 ${
                        isCenter
                          ? "text-pixiola-orange opacity-100"
                          : "opacity-0"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Interactive selector pills / dots */}
        <div className="mx-auto mt-4 flex max-w-[1640px] flex-wrap items-center justify-center gap-2 px-5 sm:mt-6">
          {PORTFOLIO_ITEMS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => stepTo(idx)}
                aria-label={`Show ${item.title}`}
                aria-current={active ? "true" : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.06em] uppercase transition-all duration-300 sm:text-[11px] ${
                  active
                    ? "bg-pixiola-orange text-white shadow-sm"
                    : "bg-[#F2F2F0] text-pixiola-text-muted hover:bg-pixiola-orange hover:text-white"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Accessible screen-reader status */}
        <p className="sr-only" aria-live="polite">
          Showing {activeItem.title}: {activeItem.category}
        </p>
        {/* Full-resolution lightbox preview */}
        <AnimatePresence>
          {lightboxItem && lightboxIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${lightboxItem.title} preview`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 8 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl overflow-hidden rounded-[22px] bg-[#111111] p-3 shadow-2xl sm:p-4"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-black">
                  <Image
                    src={lightboxItem.src}
                    alt={lightboxItem.title}
                    fill
                    sizes="(max-width: 1200px) 95vw, 1024px"
                    className="object-contain"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-white">
                  <div>
                    <p className="font-heading text-sm font-semibold tracking-[0.05em] uppercase sm:text-base">
                      {lightboxItem.title}
                    </p>
                    <p className="text-[11px] tracking-[0.06em] text-pixiola-orange uppercase">
                      {lightboxItem.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + total) % total)
                      }
                      aria-label="Previous image"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-pixiola-orange hover:bg-pixiola-orange"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % total)
                      }
                      aria-label="Next image"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-pixiola-orange hover:bg-pixiola-orange"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close preview"
                      className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-pixiola-black transition-colors hover:bg-pixiola-orange hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
