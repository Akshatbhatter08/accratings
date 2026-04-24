"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, ScaleOnScroll } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/animations/TiltCard";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-custom">
        <FadeIn>
          <SectionHeading
            label="Our Services"
            title="Comprehensive Advisory Solutions"
            description="Customized credit rating and corporate finance advisory services designed to optimise your financial profile and accelerate business growth."
          />
        </FadeIn>

        <StaggerChildren
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          staggerDelay={0.15}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.slug}>
                <TiltCard tiltAmount={8}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group block"
                  >
                    <div className="glass-card p-8 md:p-10 h-full">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)]">
                          <Icon className="w-7 h-7" />
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-3">
                        {service.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <span className="text-sm font-medium text-[var(--accent)] group-hover:underline">
                        Learn More →
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
