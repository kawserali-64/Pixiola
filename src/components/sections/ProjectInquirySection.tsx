"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import AnimatedOrangeCore from "@/components/AnimatedOrangeCore";
import {
  INQUIRY_PROJECT_SIZES,
  INQUIRY_SERVICES,
} from "@/constants/projectInquiry";

interface InquiryPreview {
  fullName: string;
  email: string;
  service: string;
  projectSize: string;
  details: string;
}

const STEP_LABELS = ["What do you need?", "How big is the project?", "Your contact details"] as const;
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProjectInquirySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [projectSize, setProjectSize] = useState("");
  const [preview, setPreview] = useState<InquiryPreview | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const formRotateX = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    shouldReduceMotion ? [0, 0, 0] : [9, 0, -5]
  );
  const formRotateY = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    shouldReduceMotion ? [0, 0, 0] : [-6, 0, 4]
  );
  const formZ = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    shouldReduceMotion ? [0, 0, 0] : [-70, 0, -24]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const inquiry: InquiryPreview = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      service,
      projectSize,
      details: String(formData.get("details") ?? ""),
    };

    setIsSending(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });

      const result: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We couldn't send your inquiry right now. Please try again.";
        setSubmitError(errorMessage);
        return;
      }

      setPreview(inquiry);
    } catch (error) {
      console.error("Failed to submit project inquiry.", error);
      setSubmitError("We couldn't send your inquiry right now. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const goToContact = () => {
    if (service && projectSize) {
      setStep(2);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="contact"
        aria-labelledby="project-inquiry-heading"
        className="w-full bg-pixiola-bg-white pt-4 pb-20 sm:pt-8 sm:pb-24 md:pb-28 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-[1640px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12 md:items-start md:gap-6 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="md:col-span-5"
            >
              <h2
                id="project-inquiry-heading"
                className="font-heading text-[clamp(1.7rem,5vw,2.4rem)] leading-[1.08] font-normal tracking-[-0.045em] text-pixiola-text-main uppercase lg:text-[clamp(2rem,3.3vw,3.2rem)]"
              >
                THE SHOW IS COMING.
                <br />
                WILL THEY NOTICE YOU?
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-pixiola-text-muted sm:mt-5 sm:text-base">
                Tell us a little about your project. We’ll take it one question
                at a time.
              </p>
            </motion.div>

            <motion.div
              style={{
                rotateX: formRotateX,
                rotateY: formRotateY,
                z: formZ,
                transformPerspective: 1200,
                transformOrigin: "left center",
              }}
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
              <div className="rounded-[26px] bg-[#F2F2F1] p-4 sm:rounded-[30px] sm:p-6 md:p-7 lg:rounded-[34px] lg:p-9">
                <div className="mx-auto max-w-[560px]">
                  <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
                    <p className="text-[9px] font-semibold tracking-[0.16em] text-pixiola-text-muted uppercase sm:text-[10px]">
                      ONE QUESTION AT A TIME
                    </p>
                    <p
                      aria-live="polite"
                      className="shrink-0 text-[9px] font-semibold tracking-[0.14em] text-pixiola-text-muted uppercase sm:text-[10px]"
                    >
                      {preview ? "INQUIRY SENT" : `STEP ${step + 1} OF 3`}
                    </p>
                  </div>

                  <div
                    role="progressbar"
                    aria-label="Inquiry progress"
                    aria-valuemin={0}
                    aria-valuemax={3}
                    aria-valuenow={preview ? 3 : step + 1}
                    className="mb-7 h-1 overflow-hidden rounded-full bg-[#DEDEDC] sm:mb-9"
                  >
                    <motion.div
                      className="h-full rounded-full bg-pixiola-orange"
                      animate={{ width: `${preview ? 100 : ((step + 1) / 3) * 100}%` }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    />
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {preview ? (
                      <motion.div
                        key="preview"
                        role="status"
                        aria-live="polite"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      >
                        <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-pixiola-orange/10 text-pixiola-orange">
                          <Check aria-hidden="true" className="h-5 w-5" />
                        </div>
                        <h3 className="font-heading text-2xl leading-tight font-bold tracking-[-0.045em] text-pixiola-text-main sm:text-3xl">
                          Inquiry sent!
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-pixiola-text-muted">
                          Your email has been sent to Pixiola. We’ll get back
                          to you at {preview.email}.
                        </p>

                        <dl className="mt-6 space-y-4 rounded-2xl bg-white p-4 sm:p-5">
                          <div>
                            <dt className="text-[9px] font-semibold tracking-[0.12em] text-pixiola-text-muted uppercase">
                              PROJECT
                            </dt>
                            <dd className="mt-1 text-sm text-pixiola-text-main">
                              {preview.service} · {preview.projectSize}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[9px] font-semibold tracking-[0.12em] text-pixiola-text-muted uppercase">
                              CONTACT
                            </dt>
                            <dd className="mt-1 break-words text-sm text-pixiola-text-main">
                              {preview.fullName} · {preview.email}
                            </dd>
                          </div>
                          {preview.details && (
                            <div>
                              <dt className="text-[9px] font-semibold tracking-[0.12em] text-pixiola-text-muted uppercase">
                                A LITTLE MORE
                              </dt>
                              <dd className="mt-1 whitespace-pre-wrap text-sm text-pixiola-text-main">
                                {preview.details}
                              </dd>
                            </div>
                          )}
                        </dl>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      >
                        <h3 className="font-heading text-[clamp(1.65rem,6vw,2.35rem)] leading-[1.05] font-bold tracking-[-0.055em] text-pixiola-text-main sm:text-[clamp(2rem,4vw,2.75rem)]">
                          {STEP_LABELS[step]}
                        </h3>

                        {step === 0 && (
                          <fieldset className="mt-6">
                            <legend className="sr-only">
                              Choose a service
                            </legend>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                              {INQUIRY_SERVICES.map((option) => (
                                <label key={option} className="cursor-pointer">
                                  <input
                                    className="peer sr-only"
                                    type="radio"
                                    name="serviceChoice"
                                    value={option}
                                    checked={service === option}
                                    onChange={() => setService(option)}
                                  />
                                  <span className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-transparent bg-white px-4 py-3 text-sm font-semibold text-pixiola-text-main transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] peer-checked:border-pixiola-orange peer-checked:bg-pixiola-orange-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pixiola-orange">
                                    {option}
                                    {service === option && (
                                      <Check
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0 text-pixiola-orange"
                                      />
                                    )}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </fieldset>
                        )}

                        {step === 1 && (
                          <fieldset className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <legend className="sr-only">
                              Choose the project size
                            </legend>
                            {INQUIRY_PROJECT_SIZES.map((option) => (
                              <label
                                key={option.name}
                                className="cursor-pointer"
                              >
                                <input
                                  className="peer sr-only"
                                  type="radio"
                                  name="projectSize"
                                  value={option.name}
                                  checked={projectSize === option.name}
                                  onChange={() => setProjectSize(option.name)}
                                />
                                <span className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-transparent bg-white px-4 py-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] peer-checked:border-pixiola-orange peer-checked:bg-pixiola-orange-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pixiola-orange">
                                  <span className="text-lg font-bold text-pixiola-text-main">
                                    {option.name}
                                  </span>
                                  <span className="mt-2 text-xs leading-relaxed text-pixiola-text-muted">
                                    {option.description}
                                  </span>
                                </span>
                              </label>
                            ))}
                          </fieldset>
                        )}

                        {step === 2 && (
                          <form
                            onSubmit={handleSubmit}
                            className="mt-6 space-y-4"
                          >
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                              <label className="block">
                                <span className="mb-2 block text-[9px] font-semibold tracking-[0.1em] text-pixiola-text-muted uppercase">
                                  YOUR NAME
                                </span>
                                <input
                                  name="fullName"
                                  type="text"
                                  autoComplete="name"
                                  placeholder="Full name"
                                  required
                                  className="inquiry-field h-12 w-full rounded-xl border border-transparent bg-white px-4 text-sm text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70"
                                />
                              </label>
                              <label className="block">
                                <span className="mb-2 block text-[9px] font-semibold tracking-[0.1em] text-pixiola-text-muted uppercase">
                                  BUSINESS EMAIL
                                </span>
                                <input
                                  name="email"
                                  type="email"
                                  autoComplete="email"
                                  placeholder="you@company.com"
                                  required
                                  className="inquiry-field h-12 w-full rounded-xl border border-transparent bg-white px-4 text-sm text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70"
                                />
                              </label>
                            </div>
                            <label className="block">
                              <span className="mb-2 block text-[9px] font-semibold tracking-[0.1em] text-pixiola-text-muted uppercase">
                                ANYTHING ELSE?{" "}
                                <span className="font-normal normal-case">
                                  (OPTIONAL)
                                </span>
                              </span>
                              <textarea
                                name="details"
                                placeholder="A deadline, event date, or anything we should know..."
                                rows={2}
                                maxLength={500}
                                className="inquiry-field min-h-20 w-full resize-y rounded-xl border border-transparent bg-white px-4 py-3 text-sm leading-relaxed text-pixiola-text-main transition-colors placeholder:text-pixiola-text-subtle/70"
                              />
                            </label>
                            {submitError && (
                              <p
                                role="alert"
                                className="text-sm leading-relaxed text-red-700"
                              >
                                {submitError}
                              </p>
                            )}
                            <button
                              type="submit"
                              disabled={isSending}
                              className="group mt-2 flex w-full cursor-pointer items-center justify-between rounded-full border border-pixiola-black bg-pixiola-black py-1.5 pr-1.5 pl-5 text-left text-[10px] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-pixiola-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pixiola-orange disabled:cursor-wait disabled:opacity-70 sm:pl-6"
                            >
                              <span>{isSending ? "SENDING INQUIRY..." : "SEND INQUIRY"}</span>
                              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-white">
                                <AnimatedOrangeCore duration={3.6} />
                                <ArrowRight className="relative z-10 h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
                              </span>
                            </button>
                          </form>
                        )}

                        {step < 2 && (
                          <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
                            {step > 0 ? (
                              <button
                                type="button"
                                onClick={() => setStep(step - 1)}
                                className="inline-flex cursor-pointer items-center gap-2 py-3 text-[10px] font-semibold tracking-[0.1em] text-pixiola-text-muted uppercase transition-colors hover:text-pixiola-text-main"
                              >
                                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                                BACK
                              </button>
                            ) : (
                              <span />
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                step === 0 && service
                                  ? setStep(1)
                                  : goToContact()
                              }
                              disabled={step === 0 ? !service : !projectSize}
                              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-pixiola-black py-3 pr-3 pl-5 text-[10px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-pixiola-dark disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              CONTINUE
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pixiola-orange">
                                <ArrowRight
                                  aria-hidden="true"
                                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                                />
                              </span>
                            </button>
                          </div>
                        )}

                        <p className="sr-only" aria-live="polite">
                          {STEP_LABELS[step]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
