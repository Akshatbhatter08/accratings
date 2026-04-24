"use client";

import { FadeIn, ScrollParallax } from "@/components/animations/FadeIn";
import { TiltCard } from "@/components/animations/TiltCard";
import { Button } from "@/components/ui/Button";
import { Award, Users, Globe, TrendingUp } from "lucide-react";

export function AboutPreview() {
  const highlights = [
    { icon: Award, label: "CA, LLB, CAIIB, ISA, CFA" },
    { icon: Users, label: "Expert Advisory Team" },
    { icon: Globe, label: "Pan India Presence" },
    { icon: TrendingUp, label: "100+ Rating Assignments" },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content with parallax */}
          <ScrollParallax offset={20}>
            <FadeIn direction="right">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-4">
                About ACC Ratings
              </span>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                A Decade of Excellence in Credit Advisory
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                Managed by dynamic and experienced professionals who have carved a
                niche with their specialised knowledge and systematic approach. Our
                team has vast experience working with credit rating agencies and
                various financial institutions.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                Led by{" "}
                <strong className="text-[var(--text-primary)]">
                  CA Jignesh Vadera
                </strong>{" "}
                — an experienced Credit Risk Professional with over a decade of
                experience in credit risk management. Previously with CARE Ratings,
                HDFC Bank, and Commonwealth Bank of Australia.
              </p>
              <Button href="/about" variant="secondary" icon>
                Learn More About Us
              </Button>
            </FadeIn>
          </ScrollParallax>

          {/* Right: Highlights Grid with parallax + tilt */}
          <ScrollParallax offset={-20}>
            <FadeIn direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {highlights.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <TiltCard key={i} tiltAmount={8}>
                      <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50 hover:border-[var(--accent-muted)] transition-all duration-300 text-center">
                        <Icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-3" />
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {item.label}
                        </p>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </FadeIn>
          </ScrollParallax>
        </div>
      </div>
    </section>
  );
}
