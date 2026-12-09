"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";

import ikramImg from "../../../public/TeamPhotos/Cinematic portrait in burnt orange (3).png";
import kawserImg from "../../../public/TeamPhotos/Kawser’s portrait in cinematic orange light (1).png";
import mahdiImg from "../../../public/TeamPhotos/Mahdi in cinematic burnt-orange light (3).png";
import sabbirImg from "../../../public/TeamPhotos/Sabbir's Portrait in Burnt Orange Light (3).png";
import sadekImg from "../../../public/TeamPhotos/Sadek portrait with burnt-orange lighting (3).png";
import shuayibImg from "../../../public/TeamPhotos/Bearded portrait with burnt-orange rim light (3).png";
import sifatImg from "../../../public/TeamPhotos/Cinematic burnt-orange portrait lighting (3).png";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: StaticImageData;
  experience: string;
  focus: string;
  bio: string;
  skills: readonly string[];
}

// Demo details for each team member — easy to update in one place
const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "shuayib",
    name: "SHUAYIB",
    role: "FOUNDER & CEO",
    image: shuayibImg,
    experience: "8+ YEARS",
    focus: "TRADE SHOW STRATEGY",
    bio: "Leads creative direction and brand strategy at Pixiola, helping ambitious exhibitors stand out on crowded trade show floors and convert foot traffic into qualified buyers.",
    skills: [
      "Creative Direction",
      "Exhibition Strategy",
      "Brand Positioning",
      "Client Leadership",
    ],
  },
  {
    id: "sabbir",
    name: "SABBIR",
    role: "BRANDING EXPERT",
    image: sabbirImg,
    experience: "6+ YEARS",
    focus: "VISUAL IDENTITY",
    bio: "Crafts distinctive brand systems, bold typography, and cohesive trade show graphics that make companies immediately recognizable from across any exhibition hall.",
    skills: [
      "Brand Identity",
      "Booth Graphics",
      "Print & Packaging",
      "Art Direction",
    ],
  },
  {
    id: "sifat",
    name: "SIFAT",
    role: "2D & 3D MOTION DESIGNER",
    image: sifatImg,
    experience: "5+ YEARS",
    focus: "3D & MOTION",
    bio: "Brings booth concepts and brand stories to life through photorealistic 3D stand visualizations, kinetic typography, and high-impact motion displays.",
    skills: [
      "3D Visualization",
      "Motion Graphics",
      "Booth Renders",
      "Product Animation",
    ],
  },
  {
    id: "mahdi",
    name: "MAHDI",
    role: "SOCIAL MEDIA DESIGNER",
    image: mahdiImg,
    experience: "4+ YEARS",
    focus: "CAMPAIGN VISUALS",
    bio: "Designs scroll-stopping social creatives and pre-show promotional campaigns that build anticipation and drive booth bookings before doors even open.",
    skills: [
      "Campaign Design",
      "Social Visuals",
      "Ad Creatives",
      "Event Promotion",
    ],
  },
  {
    id: "sadek",
    name: "SADEK",
    role: "UI UX DESIGNER",
    image: sadekImg,
    experience: "5+ YEARS",
    focus: "PRODUCT & WEB UX",
    bio: "Designs intuitive, conversion-focused web experiences and interactive digital touchpoints that capture leads seamlessly both online and at trade show kiosks.",
    skills: [
      "UI/UX Design",
      "Design Systems",
      "Interactive Prototypes",
      "Conversion Flows",
    ],
  },
  {
    id: "kawser",
    name: "KAWSER",
    role: "WEB DEVELOPER",
    image: kawserImg,
    experience: "5+ YEARS",
    focus: "FRONTEND & MOTION",
    bio: "Engineers fast, responsive web applications and fluid interactive interfaces with clean architecture, modern animations, and pixel-accurate execution.",
    skills: [
      "Next.js & React",
      "TypeScript",
      "Motion Engineering",
      "Performance",
    ],
  },
  {
    id: "ikram",
    name: "IKRAM",
    role: "DIGITAL MARKETING & SEO",
    image: ikramImg,
    experience: "5+ YEARS",
    focus: "GROWTH & SEARCH",
    bio: "Connects creative excellence with measurable pipeline growth through targeted search optimization, paid acquisition, and post-event lead nurturing.",
    skills: [
      "Technical SEO",
      "Paid Acquisition",
      "Growth Analytics",
      "Lead Generation",
    ],
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCardProps {
  member: TeamMember;
  index: number;
  shouldReduceMotion: boolean;
  parallaxY?: MotionValue<number>;
  onSelect: () => void;
}

function TeamCard({
  member,
  index,
  shouldReduceMotion,
  parallaxY,
  onSelect,
}: TeamCardProps) {
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        style={parallaxY ? { y: parallaxY } : undefined}
        className={parallaxY ? "will-change-transform" : undefined}
      >
        <motion.button
          type="button"
          initial={{
            opacity: 0,
            y: 24,
            rotateX: shouldReduceMotion ? 0 : 14,
            rotateY: shouldReduceMotion ? 0 : ((index % 3) - 1) * 8,
            z: shouldReduceMotion ? 0 : -65,
          }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, z: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.65,
            delay: Math.min(index * 0.06, 0.3),
            ease: EASE_OUT_EXPO,
          }}
          onClick={onSelect}
          aria-label={`View ${member.name}, ${member.role} details`}
          className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[22px] bg-[#0B0603] text-left ring-1 ring-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-14px_rgba(243,107,33,0.28)] hover:ring-pixiola-orange/70 focus-visible:ring-2 focus-visible:ring-pixiola-orange sm:rounded-[24px] lg:rounded-[26px]"
        >
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, 31vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />

          {/* Bottom dark gradient scrim for crisp name & role legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/95 via-black/45 to-transparent"
          />

          {/* Subtle hover indicator badge */}
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:bg-pixiola-orange group-hover:opacity-100 sm:top-4 sm:right-4 sm:h-9 sm:w-9"
          >
            <Plus className="h-4 w-4" />
          </span>

          {/* Name & role */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-6">
            <p className="font-heading text-sm leading-tight font-medium tracking-[0.02em] text-white uppercase sm:text-base lg:text-[17px]">
              {member.name}
            </p>
            <p className="mt-1 text-[10px] font-medium tracking-[0.06em] text-white/75 uppercase sm:text-[11px]">
              {member.role}
            </p>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const founder = TEAM_MEMBERS[0];
  const restMembers = TEAM_MEMBERS.slice(1);
  const total = TEAM_MEMBERS.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const midColY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [24, -24]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      else if (e.key === "ArrowRight")
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
      else if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, total]);

  const selectedMember =
    selectedIndex !== null ? TEAM_MEMBERS[selectedIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Pixiola Team"
        className="w-full bg-pixiola-bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:gap-6">
            {/* Row 1, Col 1: Founder card */}
            <TeamCard
              member={founder}
              index={0}
              shouldReduceMotion={shouldReduceMotion ?? false}
              onSelect={() => setSelectedIndex(0)}
            />

            {/* Row 1, Cols 2-3: Editorial statement matching reference */}
            <div className="order-first flex items-start pb-4 sm:order-none sm:col-span-1 sm:pb-0 md:col-span-2 md:pl-8 lg:pl-14 xl:pl-20">
              <motion.p
                initial={{
                  opacity: 0,
                  y: 18,
                  rotateX: shouldReduceMotion ? 0 : 10,
                  z: shouldReduceMotion ? 0 : -35,
                }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                style={{
                  transformPerspective: 900,
                  transformOrigin: "left bottom",
                }}
                className="font-heading max-w-[440px] text-[clamp(1.125rem,3.4vw,1.375rem)] leading-[1.22] font-normal tracking-[-0.02em] text-[#4A4A4A] uppercase sm:max-w-[480px] sm:text-[clamp(1.15rem,2vw,1.45rem)] lg:max-w-[540px] lg:text-[clamp(1.25rem,1.75vw,1.6875rem)]"
              >
                REAL PEOPLE, STRATEGIC THINKING, AND ORIGINAL WORK BUILT AROUND
                YOUR BUSINESS GROWTH.
              </motion.p>
            </div>

            {/* Rows 2 & 3: Remaining 6 team cards */}
            {restMembers.map((member, idx) => (
              <TeamCard
                key={member.id}
                member={member}
                index={idx + 1}
                shouldReduceMotion={shouldReduceMotion ?? false}
                parallaxY={idx === 1 || idx === 4 ? midColY : undefined}
                onSelect={() => setSelectedIndex(idx + 1)}
              />
            ))}
          </div>
        </div>

        {/* Member Details Popup Modal */}
        <AnimatePresence>
          {selectedMember && selectedIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedMember.name} profile details`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[24px] bg-[#0C0B0B] text-white shadow-2xl ring-1 ring-white/10 md:grid-cols-12"
              >
                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close member details"
                  className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-pixiola-orange sm:top-4 sm:right-4"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Left portrait */}
                <div className="relative aspect-[4/3] w-full bg-[#080808] md:col-span-5 md:aspect-auto md:min-h-[420px]">
                  <Image
                    src={selectedMember.image}
                    alt={`${selectedMember.name} — ${selectedMember.role}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 340px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0B0B] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0C0B0B]/40"
                  />
                </div>

                {/* Right details */}
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-pixiola-orange"
                      />
                      <span className="text-[10px] font-semibold tracking-[0.1em] text-pixiola-orange uppercase">
                        {selectedMember.role}
                      </span>
                    </div>

                    <h3 className="font-heading mt-3 text-2xl font-medium tracking-[-0.02em] text-white uppercase sm:text-3xl">
                      {selectedMember.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                      {selectedMember.bio}
                    </p>

                    {/* Quick stats */}
                    <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                      <div>
                        <p className="text-[10px] tracking-[0.08em] text-white/45 uppercase">
                          EXPERIENCE
                        </p>
                        <p className="font-heading mt-0.5 text-sm font-medium text-white">
                          {selectedMember.experience}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] tracking-[0.08em] text-white/45 uppercase">
                          SPECIALTY
                        </p>
                        <p className="font-heading mt-0.5 text-sm font-medium text-white">
                          {selectedMember.focus}
                        </p>
                      </div>
                    </div>

                    {/* Core skills */}
                    <div className="mt-5">
                      <p className="text-[10px] font-medium tracking-[0.1em] text-white/45 uppercase">
                        CORE EXPERTISE
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedMember.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium tracking-[0.04em] text-white/85 uppercase"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer Navigation */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-heading text-xs tracking-[0.06em] text-white/50 tabular-nums">
                      {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((selectedIndex - 1 + total) % total)
                        }
                        aria-label="Previous team member"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-pixiola-orange hover:bg-pixiola-orange"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % total)
                        }
                        aria-label="Next team member"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-pixiola-orange hover:bg-pixiola-orange"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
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
