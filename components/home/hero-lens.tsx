"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

// A glass lens to drag around the hero. It rests on the panel edge below, clear
// of text: Safari and Firefox blur what is behind it instead of bending it.
export default function HeroLens() {
  const area = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <div
        ref={area}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-52 top-0"
      />
      <motion.div
        aria-hidden
        drag
        dragConstraints={area}
        dragElastic={0.1}
        whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
        className="absolute -bottom-14 right-2 z-10 size-24 cursor-grab touch-none active:cursor-grabbing sm:-bottom-20 sm:size-36 lg:-bottom-[6.5rem] lg:size-40"
      >
        <LiquidGlass
          aberration={14}
          bevelDepth={37}
          className="size-full shadow-[0_12px_40px_rgb(0_0_0/0.25),inset_0_1px_0_rgb(255_255_255/0.5)]"
        />
      </motion.div>
    </>
  );
}
