"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const FALLBACK = "/companies/placeholder.jpg";

export const CompanyImageRotator = ({ images, alt }: { images: string[]; alt: string }) => {
  const normalized = useMemo(() => {
    const five = images.slice(0, 5);
    while (five.length < 5) five.push(FALLBACK);
    return five;
  }, [images]);

  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % normalized.length);
    }, 1900);

    return () => window.clearInterval(timer);
  }, [normalized.length]);

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[rgba(15,23,42,0.08)] bg-white/70 sm:h-56">
      <AnimatePresence mode="wait">
        <motion.div
          key={normalized[index] + index}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={broken[index] ? FALLBACK : normalized[index]}
            alt={`${alt} preview ${index + 1}`}
            className="h-full w-full object-cover"
            onError={() => setBroken((prev) => ({ ...prev, [index]: true }))}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
