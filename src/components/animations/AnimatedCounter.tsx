"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
  labelClassName?: string;
}

function parseValue(val: string): { num: number; prefix: string; suffix: string } {
  const match = val.match(/^([₹]?)(\d+)(.*)/);
  if (!match) return { num: 0, prefix: "", suffix: val };
  return {
    prefix: match[1] || "",
    num: parseInt(match[2], 10),
    suffix: match[3] || "",
  };
}

export function AnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { num, prefix, suffix } = parseValue(value);

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    stiffness: 80,
    damping: 20,
    duration: 1.5,
  });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView) {
      motionVal.set(num);
    }
  }, [isInView, num, motionVal]);

  useEffect(() => {
    const unsub = springVal.on("change", (v) => {
      setDisplay(Math.round(v).toString());
    });
    return unsub;
  }, [springVal]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      {prefix}
      {display}
      {suffix}
    </motion.span>
  );
}
