import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactContent } from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with ACC Ratings for credit rating advisory and corporate finance consultation. Call, email, or visit our Ahmedabad office.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Get in Touch"
        description="Ready to elevate your credit profile? Connect with our team of experts."
      />
      <ContactContent />
    </>
  );
}
