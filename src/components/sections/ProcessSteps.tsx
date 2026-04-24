"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/services";

export function ProcessSteps() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end center"],
  });

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container-custom">
        <FadeIn>
          <SectionHeading
            label="Our Process"
            title="How We Work"
            description="A structured, transparent approach to every engagement — from initial analysis to successful outcome."
          />
        </FadeIn>

        {/* Steps container with connecting line */}
        <div className="relative">
          {/* Animated connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-[2px] bg-[var(--border)]">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-hover)] to-[var(--accent)] shadow-[0_0_10px_var(--accent-muted)]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <ProcessStep key={i} step={step} index={i} Icon={Icon} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
  Icon,
}: {
  step: { title: string; description: string };
  index: number;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 30, scale: 0.9 }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.2,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="relative text-center md:text-left"
    >
      {/* Step Number with pop animation */}
      <motion.div
        initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
        animate={
          isInView
            ? { scale: 1, rotate: 0, opacity: 1 }
            : { scale: 0.5, rotate: -10, opacity: 0 }
        }
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        className="text-7xl font-bold text-[var(--bg-tertiary)] absolute -top-4 left-0 md:left-0 select-none pointer-events-none"
      >
        {String(index + 1).padStart(2, "0")}
      </motion.div>
      <div className="relative pt-8">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] mb-5 mx-auto md:mx-0 relative z-10">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold mb-3">{step.title}</h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}
