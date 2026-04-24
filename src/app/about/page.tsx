"use client";

import { PageHero } from "@/components/sections/PageHero";
import { AboutContent } from "./AboutContent";

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="A Decade of Excellence in Credit Advisory"
        description="Managed by dynamic professionals who have carved a niche with specialised knowledge and systematic approach."
      />
      <AboutContent />
    </>
  );
}

