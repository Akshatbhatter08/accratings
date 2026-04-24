"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { siteConfig } from "@/data/siteConfig";



export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY1 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-20 pb-20 md:pt-24 md:pb-32"
    >
      {/* Mesh Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] hero-mesh-1 opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] hero-mesh-2 opacity-40 pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 container-custom text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/50 text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            Trusted Since 2013
          </span>
        </motion.div>

        <motion.div style={{ y: textY1 }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 max-w-4xl mx-auto"
          >
            Elevating Corporate Credit.{" "}
            <span className="gradient-text">Accelerating Growth.</span>
          </motion.h1>
        </motion.div>

        <motion.div style={{ y: textY2 }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premier credit rating and corporate finance advisory firm. We help
            businesses optimise their credit profiles, reduce borrowing costs,
            and unlock sustainable growth.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Button href="/services" variant="primary" size="lg" icon>
            Explore Services
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Get in Touch
          </Button>
        </motion.div>

        {/* Animated Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto"
        >
          {siteConfig.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <AnimatedCounter
                value={stat.value}
                className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-1 block"
              />
              <div className="text-xs md:text-sm text-[var(--text-muted)] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  );
}
