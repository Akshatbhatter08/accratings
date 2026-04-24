"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { whyAccPoints, processSteps } from "@/data/services";

export function WhyAccContent() {
  return (
    <>
      {/* Key Differentiators */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading
              label="Our Strengths"
              title="What Sets Us Apart"
              description="Six pillars of excellence that define the ACC Ratings difference."
            />
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {whyAccPoints.map((point, i) => {
              const Icon = point.icon;
              return (
                <StaggerItem key={i}>
                  <div className="glass-card p-8 h-full">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-3">{point.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Our Role */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading
              label="Our Role"
              title="How We Deliver Results"
              description="A structured approach from analysis to successful outcome."
            />
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={i}>
                  <div className="relative text-center">
                    <div className="text-8xl font-bold text-[var(--bg-tertiary)] select-none pointer-events-none mb-[-2rem]">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="relative p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50">
                      <Icon className="w-10 h-10 text-[var(--accent)] mx-auto mb-4" />
                      <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>

          <FadeIn delay={0.3}>
            <p className="text-center text-sm text-[var(--accent)] font-medium mt-10 uppercase tracking-wider">
              ✦ Continuous Rating Process — Going the extra mile is our standard
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container-custom">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience the ACC Difference
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
              Partner with a team that combines deep expertise with unwavering
              commitment to your success.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg" icon>
                Start a Conversation
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
