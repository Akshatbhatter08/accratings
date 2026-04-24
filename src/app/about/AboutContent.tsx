"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import {
  Heart,
  ShieldCheck,
  Briefcase,
  Lightbulb,
  Star,
  Award,
  MapPin,
  Users,
  TrendingUp,
  Building2,
} from "lucide-react";

const values = [
  { icon: Heart, title: "Ethics", description: "Unwavering commitment to ethical practices in every engagement." },
  { icon: ShieldCheck, title: "Integrity", description: "Transparent and honest advisory built on trust and accountability." },
  { icon: Briefcase, title: "Professionalism", description: "Industry-leading standards of service and communication." },
  { icon: Lightbulb, title: "Value Creation", description: "Delivering measurable outcomes that drive real business impact." },
  { icon: Star, title: "Customer Satisfaction", description: "Going the extra mile to exceed client expectations consistently." },
];

export function AboutContent() {
  return (
    <>
      {/* Core Values */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading
              label="Our Foundation"
              title="Core Values That Drive Us"
              description="Ethics, integrity, and professionalism form the bedrock of every relationship and engagement."
            />
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" staggerDelay={0.1}>
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={i}>
                  <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] hover:border-[var(--accent-muted)] transition-all duration-300 text-center h-full">
                    <Icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-4" />
                    <h3 className="text-base font-bold mb-2">{value.title}</h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="container-custom">
          <FadeIn>
            <SectionHeading label="Track Record" title="Our Achievements" />
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-6" staggerDelay={0.1}>
            {siteConfig.stats.map((stat, i) => {
              const icons = [Award, Building2, MapPin, Users];
              const Icon = icons[i];
              return (
                <StaggerItem key={i}>
                  <div className="text-center p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/50">
                    <Icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-4" />
                    <div className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Key Promoter */}
      <section className="py-24 md:py-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <FadeIn direction="right">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-4">
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                CA Jignesh Vadera
              </h2>
              <p className="text-sm text-[var(--accent)] font-medium mb-6">
                CA, LLB, CAIIB, ISA, CFA USA – L1
              </p>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                <p>
                  An experienced Credit Risk Professional with over a decade of expertise
                  in Credit Risk Management. Jignesh is the instrumental force behind
                  ACC Ratings&apos; credit rating advisory services, bringing an acute
                  analytical approach to every engagement.
                </p>
                <p>
                  His in-depth knowledge of credit rating processes proves invaluable in
                  the execution of complex and challenging rating assignments. He has
                  successfully assisted emerging growth companies complete over 100
                  credit rating assignments across diverse industries.
                </p>
                <p>
                  Previously served in Credit Risk departments at CARE Ratings, HDFC
                  Bank, and Commonwealth Bank of Australia. A member of ICAI, certified
                  Associate Member of the Indian Institute of Banking, and holds a Law
                  degree.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: TrendingUp, label: "100+ Rating Assignments" },
                  { icon: Building2, label: "CARE, HDFC, CBA Experience" },
                  { icon: Award, label: "ICAI Member" },
                  { icon: Users, label: "Decade of Expertise" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] text-center"
                    >
                      <Icon className="w-7 h-7 text-[var(--accent)] mx-auto mb-3" />
                      <p className="text-sm text-[var(--text-secondary)]">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[var(--bg-secondary)] text-center">
        <div className="container-custom">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
              Partner with a team that brings both expertise and dedication to
              every credit advisory engagement.
            </p>
            <Button href="/contact" variant="primary" size="lg" icon>
              Get in Touch
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
