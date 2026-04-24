"use client";

import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetailContent } from "../corporate-finance-advisory/ServiceDetailContent";

export default function CreditRatingPage() {
  const service = services.find((s) => s.slug === "credit-rating-advisory");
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
