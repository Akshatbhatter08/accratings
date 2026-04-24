"use client";

import { ReactNode } from "react";
import { ReactLenis } from "lenis/react"; // uncomment after running: npm install lenis

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <>
      <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothWheel: true }}>
        {children}
      </ReactLenis>
    </>
  );
}
