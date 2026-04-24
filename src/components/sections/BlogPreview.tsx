"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerChildren, StaggerItem } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { blogPosts } from "@/data/blog";

export function BlogPreview() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-24 md:py-32">
      <div className="container-custom">
        <FadeIn>
          <SectionHeading
            label="Latest Insights"
            title="Stay Informed"
            description="Expert analysis on credit ratings, regulatory updates, and financial advisory best practices."
          />
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12" staggerDelay={0.12}>
          {latestPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <article className="glass-card overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/60 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-[var(--accent-muted)] text-[var(--accent)] rounded-full border border-[var(--accent)]/20">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </div>
                    <h3 className="text-base font-bold mb-3 line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-[var(--accent)]">
                      Read More
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.3}>
          <div className="text-center">
            <Button href="/blog" variant="secondary" icon>
              View All Insights
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
