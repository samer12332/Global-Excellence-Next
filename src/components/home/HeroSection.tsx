"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export const HeroSection = () => (
  <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-20 sm:py-28">
    <div className="absolute inset-0 -z-10 bg-lux-gradient" />
    <div className="container-lux">
      <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="mb-4 text-sm uppercase tracking-[0.28em] text-gold">
        Global Prestige Awards
      </motion.p>
      <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">
        Celebrating Global Excellence
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }} className="mt-5 max-w-3xl text-muted sm:text-lg">
        Explore award-winning companies from around the world and discover the countries, industries, and achievements shaping global innovation.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }} className="mt-8 flex flex-wrap gap-3">
        <Link href="/#map" className="rounded-xl border border-gold/50 bg-gold/15 px-5 py-3 text-sm font-medium text-gold transition-colors hover:bg-gold/20">Explore Countries</Link>
        <Link href="/#winners" className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium transition-colors hover:border-white/40">View Winners</Link>
      </motion.div>
    </div>
  </section>
);
