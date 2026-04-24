"use client";

import { FadeIn, ScrollParallax } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TiltCard } from "@/components/animations/TiltCard";
import { whyAccPoints } from "@/data/services";

export function WhyAccPreview() {
  const previewPoints = whyAccPoints.slice(0, 3);
  const parallaxOffsets = [30, 0, -30]; // staggered depth

  return (
    <section className="py-24 md:py-32">
      <div className="container-custom">
        <FadeIn>
          <SectionHeading
            label="Why ACC Ratings"
            title="Your Trusted Credit Advisory Partner"
            description="We take complete responsibility of every assignment — guiding you through every stage of the credit assessment process."
          />
        </FadeIn>

        <StaggerChildren
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12"
          staggerDelay={0.12}
        >
          {previewPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <StaggerItem key={i}>
                <ScrollParallax offset={parallaxOffsets[i]}>
                  <TiltCard tiltAmount={6}>
                    <div className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50 hover:border-[var(--accent-muted)] transition-all duration-300">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] mb-5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold mb-3">{point.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </TiltCard>
                </ScrollParallax>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        <FadeIn delay={0.3}>
          <div className="text-center">
            <Button href="/why-acc" variant="secondary" icon>
              See All Differentiators
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
