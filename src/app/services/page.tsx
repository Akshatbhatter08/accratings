"use client";

import { PageHero } from "@/components/sections/PageHero";
import { ServicesOverviewContent } from "./ServicesOverviewContent";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title="Comprehensive Advisory Solutions"
        description="Focused on delivering customized credit rating and corporate finance advisory to help you achieve optimal financial outcomes."
      />
      <ServicesOverviewContent />
    </>
  );
}

