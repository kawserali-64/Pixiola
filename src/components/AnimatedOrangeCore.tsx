"use client";

import { motion } from "framer-motion";

export default function AnimatedOrangeCore({
  duration = 3.8,
}: {
  duration?: number;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#140602]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ["-58%", "-6%", "-58%"] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-[260%]"
        style={{
          background:
            "linear-gradient(90deg, #140602 0%, #7C2604 18%, #D94E0A 36%, #F36B21 52%, #FF823D 62%, #7D2705 82%, #140602 100%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0, 0.08, 0.58, 0] }}
        transition={{
          duration,
          times: [0, 0.45, 0.72, 1],
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-0 bg-[#6E1C02] mix-blend-multiply"
      />
    </>
  );
}
