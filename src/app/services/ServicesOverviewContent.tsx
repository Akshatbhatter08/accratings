"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";

export function ServicesOverviewContent() {
  return (
    <>
      {/* Services Cards */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <StaggerChildren className="space-y-8" staggerDelay={0.15}>
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.slug}>
                  <div className="glass-card p-8 md:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                      <div className="lg:col-span-2">
                        <div className="flex items-start gap-4 mb-5">
                          <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)] flex-shrink-0">
                            <Icon className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                            <p className="text-[var(--text-secondary)] leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        {/* Process Steps */}
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {service.process.slice(0, 4).map((step, i) => {
                            const StepIcon = step.icon;
                            return (
                              <div key={i} className="flex items-start gap-3">
                                <StepIcon className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-sm font-medium text-[var(--text-primary)]">
                                    {step.title}
                                  </p>
                                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                                    {step.description.slice(0, 80)}...
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col items-start lg:items-end gap-4">
                        {service.benefits && (
                          <div className="space-y-2 mb-4">
                            {service.benefits.slice(0, 3).map((b, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                                <span className="text-sm text-[var(--text-secondary)]">{b}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <Button href={`/services/${service.slug}`} variant="primary" icon>
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Why You Need It */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading
              label="Why It Matters"
              title="The Impact of Optimal Credit Ratings"
            />
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
            {[
              {
                title: "Lower Borrowing Costs",
                description: "Better credit ratings directly translate to reduced interest rates on your borrowings.",
              },
              {
                title: "Enhanced Fund Availability",
                description: "High credit ratings attract favourable terms and timely availability of finance.",
              },
              {
                title: "Improved Market Valuation",
                description: "Stronger ratings boost corporate image, investor confidence, and overall market valuation.",
              },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50 text-center">
                  <div className="text-4xl font-bold text-[var(--accent)] mb-4">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container-custom">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Expert Advisory?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
              Let our team assess your requirements and develop a customised
              strategy for your organisation.
            </p>
            <Button href="/contact" variant="primary" size="lg" icon>
              Book a Consultation
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
