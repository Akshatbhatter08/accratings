"use client";

import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { ServiceDetail } from "@/data/services";

export function ServiceDetailContent({ service }: { service: ServiceDetail }) {
  return (
    <>
      {/* Description */}
      <section className="py-24 md:py-32">
        <div className="container-custom max-w-3xl">
          <FadeIn>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              {service.longDescription}
            </p>
          </FadeIn>

          {/* Benefits */}
          {service.benefits && (
            <FadeIn delay={0.15}>
              <div className="mt-12 p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                <h3 className="text-lg font-bold mb-5">Key Benefits</h3>
                <div className="space-y-3">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading label="Our Approach" title="How We Work" />
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6" staggerDelay={0.1}>
            {service.process.map((step, i) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={i}>
                  <div className="text-center p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50 h-full">
                    <div className="text-xs font-bold text-[var(--accent)] mb-3">
                      STEP {String(i + 1).padStart(2, "0")}
                    </div>
                    <Icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-4" />
                    <h4 className="text-sm font-bold mb-2">{step.title}</h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Categories (if available) */}
      {service.categories && (
        <section className="py-24 md:py-32">
          <div className="container-custom">
            <FadeIn>
              <SectionHeading label="Service Areas" title="What We Cover" />
            </FadeIn>

            <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
              {service.categories.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <StaggerItem key={i}>
                    <div className="glass-card p-8 h-full">
                      <Icon className="w-10 h-10 text-[var(--accent)] mb-5" />
                      <h3 className="text-lg font-bold mb-3">{cat.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerChildren>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-[var(--bg-secondary)] text-center">
        <div className="container-custom">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
              Connect with our expert team to discuss how we can help your
              organisation achieve its financial objectives.
            </p>
            <Button href="/contact" variant="primary" size="lg" icon>
              Consult Our Team
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
