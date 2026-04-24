"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.5, 1]);

  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      {/* Radial pulse beacon */}
      <div className="cta-pulse" />
      <div className="cta-pulse-ring" />
      <div className="cta-pulse-ring" style={{ animationDelay: "1s" }} />
      <div className="cta-pulse-ring" style={{ animationDelay: "2s" }} />

      {/* Orbiting glow dot */}
      <div className="glow-orb hidden md:block" />

      <motion.div
        style={{ scale, opacity }}
        className="relative z-10 container-custom text-center"
      >
        <FadeIn>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-4">
            Get Started
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 max-w-2xl mx-auto">
            Ready to Elevate Your Credit Rating?
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-10">
            Connect with our team of experts to discuss how we can help
            strengthen your credit profile and unlock better financial terms.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg" icon>
              Book a Consultation
            </Button>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors text-base"
            >
              <Phone className="w-5 h-5" />
              {siteConfig.contact.phone}
            </a>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
}
