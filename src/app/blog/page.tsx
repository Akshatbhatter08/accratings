import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { BlogListContent } from "./BlogListContent";

export const metadata: Metadata = {
  title: "Blog — Insights & Knowledge Base",
  description:
    "Expert insights on credit ratings, regulatory updates, financial advisory, and industry best practices from ACC Ratings.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="Knowledge Base"
        title="Insights & Updates"
        description="Expert analysis on credit ratings, regulatory changes, and financial advisory best practices."
      />
      <BlogListContent />
    </>
  );
}

