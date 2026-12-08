"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedOrangeCore from "@/components/AnimatedOrangeCore";

interface InquiryPreview {
  fullName: string;
  email: string;
  service: string;
  details: string;
}

const SERVICES = [
  "EXHIBITION STAND DESIGN",
  "TRADE SHOW GRAPHICS",
  "3D/2D MOTION DESIGN",
  "BRANDING",
  "DIGITAL MARKETING",
  "UI/UX & DEVELOPMENT",
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProjectInquirySection() {
  const [preview, setPreview] = useState<InquiryPreview | null>(null);

  const handlePreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPreview({
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? ""),
      details: String(formData.get("details") ?? ""),
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="project-inquiry-heading"
        className="w-full bg-pixiola-bg-white pt-4 pb-20 sm:pt-8 sm:pb-24 md:pb-28 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12 md:items-start md:gap-6 lg:gap-10">
            <motion.h2
              id="project-inquiry-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="font-heading text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-normal tracking-[-0.045em] text-pixiola-text-main uppercase md:col-span-5 md:pt-1 lg:text-[clamp(2rem,3.3vw,3.2rem)]"
            >
              THE SHOW IS COMING.
              <br />
              WILL THEY NOTICE YOU?
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className="md:col-span-7"
            >
              <form
                onSubmit={handlePreview}
                onChange={() => setPreview(null)}
                className="rounded-[26px] bg-[#F2F2F1] p-5 sm:rounded-[30px] sm:p-7 md:p-8 lg:rounded-[34px] lg:p-10"
              >
                <div className="space-y-4 sm:space-y-5">
                  <label className="block">
                    <span className="mb-2 block text-[9px] font-medium tracking-[0.04em] text-pixiola-text-main uppercase sm:text-[10px]">
                      FULL NAME
                    </span>
                    <input
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      className="inquiry-field h-10 w-full rounded-[9px] border border-transparent bg-white px-3.5 text-[13px] text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70 sm:h-11 sm:px-4"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[9px] font-medium tracking-[0.04em] text-pixiola-text-main uppercase sm:text-[10px]">
                      BUSINESS EMAIL
                    </span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                      className="inquiry-field h-10 w-full rounded-[9px] border border-transparent bg-white px-3.5 text-[13px] text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70 sm:h-11 sm:px-4"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[9px] font-medium tracking-[0.04em] text-pixiola-text-main uppercase sm:text-[10px]">
                      WHAT CAN WE HELP WITH?
                    </span>
                    <select
                      name="service"
                      defaultValue=""
                      required
                      className="inquiry-field h-10 w-full cursor-pointer rounded-[9px] border border-transparent bg-white px-3.5 text-[13px] text-pixiola-text-main transition-colors sm:h-11 sm:px-4"
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-[9px] font-medium tracking-[0.04em] text-pixiola-text-main uppercase sm:text-[10px]">
                      PROJECT DETAILS
                    </span>
                    <textarea
                      name="details"
                      placeholder="Tell us a little about your project..."
                      required
                      rows={3}
                      className="inquiry-field min-h-20 w-full resize-y rounded-[9px] border border-transparent bg-white px-3.5 py-3 text-[13px] leading-relaxed text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70 sm:min-h-24 sm:px-4"
                    />
                  </label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="group mt-7 flex w-full cursor-pointer items-center justify-between rounded-full border border-pixiola-black bg-pixiola-black py-1.5 pr-1.5 pl-5 text-left text-[9px] font-medium tracking-[0.04em] text-white uppercase transition-colors hover:bg-pixiola-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pixiola-orange sm:mt-8 sm:pl-6 sm:text-[10px]"
                >
                  <span>PREVIEW PROJECT INQUIRY</span>
                  <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-white sm:h-10 sm:w-10">
                    <AnimatedOrangeCore duration={3.6} />
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-[18px] sm:w-[18px]" />
                  </span>
                </motion.button>

                <AnimatePresence initial={false}>
                  {preview && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, height: 0, y: 8 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 8 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="mt-5 overflow-hidden"
                    >
                      <div className="rounded-2xl bg-white p-4 sm:p-5">
                        <p className="text-[9px] font-semibold tracking-[0.1em] text-pixiola-orange uppercase">
                          INQUIRY PREVIEW
                        </p>
                        <dl className="mt-3 space-y-3 text-xs text-pixiola-text-main">
                          <div>
                            <dt className="text-[9px] tracking-[0.08em] text-pixiola-text-muted uppercase">
                              NAME &amp; EMAIL
                            </dt>
                            <dd className="mt-0.5 break-words">
                              {preview.fullName} · {preview.email}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[9px] tracking-[0.08em] text-pixiola-text-muted uppercase">
                              SERVICE
                            </dt>
                            <dd className="mt-0.5">{preview.service}</dd>
                          </div>
                          <div>
                            <dt className="text-[9px] tracking-[0.08em] text-pixiola-text-muted uppercase">
                              PROJECT DETAILS
                            </dt>
                            <dd className="mt-0.5 whitespace-pre-wrap">
                              {preview.details}
                            </dd>
                          </div>
                        </dl>
                        <button
                          type="button"
                          onClick={() => setPreview(null)}
                          className="mt-4 cursor-pointer text-[9px] font-semibold tracking-[0.08em] text-pixiola-text-muted uppercase transition-colors hover:text-pixiola-orange"
                        >
                          EDIT INQUIRY
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
