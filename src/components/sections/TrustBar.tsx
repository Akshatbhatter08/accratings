"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { siteConfig } from "@/data/siteConfig";

export function TrustBar() {
  const clients = siteConfig.clients;

  return (
    <section className="py-16 md:py-20 border-y border-[var(--border)] overflow-hidden">
      <FadeIn>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-10">
          Trusted by Industry Leaders Across India
        </p>
      </FadeIn>

      {/* Infinite Marquee */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div className="marquee-track">
          {/* First set */}
          {clients.map((client, i) => (
            <div
              key={`a-${i}`}
              className="w-32 md:w-40 h-16 md:h-20 flex items-center justify-center flex-shrink-0 grayscale hover:grayscale-0 opacity-50 hover:opacity-90 transition-all duration-300"
              title={client.name}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={80}
                className="w-auto h-auto max-w-full max-h-full object-contain brightness-0 invert"
                unoptimized
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {clients.map((client, i) => (
            <div
              key={`b-${i}`}
              className="w-32 md:w-40 h-16 md:h-20 flex items-center justify-center flex-shrink-0 grayscale hover:grayscale-0 opacity-50 hover:opacity-90 transition-all duration-300"
              title={client.name}
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={120}
                height={80}
                className="w-auto h-auto max-w-full max-h-full object-contain brightness-0 invert"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
