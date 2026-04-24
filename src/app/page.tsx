"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyAccPreview } from "@/components/sections/WhyAccPreview";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTASection } from "@/components/sections/CTASection";
import dynamic from "next/dynamic";

const Global3DScene = dynamic(
  () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  { ssr: false }
);

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Global 3D Background */}
      <Global3DScene />

      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyAccPreview />
      <ProcessSteps />
      <AboutPreview />
      <BlogPreview />
      <CTASection />
    </>
  );
}
