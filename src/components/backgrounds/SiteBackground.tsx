"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

const CONCRETE_BG_SRC = "https://img.b2bpic.net/free-photo/blotted-vertical-lines-wall-texture_1194-6828.jpg";

export default function SiteBackground() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const shiftY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--card), var(--foreground) 5%) 0%, var(--background) 48%, color-mix(in srgb, var(--deep), var(--card) 55%) 100%)",
        }}
      />

      <MotionMedia
        src={CONCRETE_BG_SRC}
        alt="Board-formed architectural concrete wall texture"
        loading="eager"
        decoding="async"
        style={{ y: reduce ? 0 : shiftY }}
        className="absolute inset-x-0 -top-[2%] h-[110%] w-full object-cover opacity-[0.82] grayscale contrast-[1.12] brightness-[1.08] will-change-transform"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--background) 24%, transparent) 0%, color-mix(in srgb, var(--background) 36%, transparent) 50%, color-mix(in srgb, var(--deep) 48%, transparent) 100%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(64% 52% at 10% 14%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 72%), radial-gradient(58% 46% at 92% 84%, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 74%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0, transparent calc(25% - 1px), color-mix(in srgb, var(--foreground) 7%, transparent) calc(25% - 1px), color-mix(in srgb, var(--foreground) 7%, transparent) 25%), repeating-linear-gradient(180deg, transparent 0, transparent calc(18rem - 1px), color-mix(in srgb, var(--foreground) 5%, transparent) calc(18rem - 1px), color-mix(in srgb, var(--foreground) 5%, transparent) 18rem)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.9) 45%, rgba(0,0,0,0.5) 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.9) 45%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 90% at 50% 45%, transparent 48%, color-mix(in srgb, var(--deep) 32%, transparent) 100%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-soft-light"
        style={{ backgroundImage: GRAIN_URL }}
      />
    </div>
  );
}
