"use client";

import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetailContent } from "./ServiceDetailContent";

export default function CorporateFinancePage() {
  const service = services.find((s) => s.slug === "corporate-finance-advisory");
  if (!service) return notFound();

  return (
    <>
      <PageHero
        label="Services"
        title={service.title}
        description={service.description}
      />
      <ServiceDetailContent service={service} />
    </>
  );
}

