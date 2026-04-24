"use client";

import { PageHero } from "@/components/sections/PageHero";
import { WhyAccContent } from "./WhyAccContent";

export default function WhyAccPage() {
  return (
    <>
      <PageHero
        label="Why ACC"
        title="Why Choose ACC Ratings?"
        description="We work with all credit rating agencies in India, bringing pioneering expertise and complete accountability to every engagement."
      />
      <WhyAccContent />
    </>
  );
}

