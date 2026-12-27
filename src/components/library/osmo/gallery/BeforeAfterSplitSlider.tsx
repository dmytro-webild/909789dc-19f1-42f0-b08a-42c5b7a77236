"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(Draggable);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ImageCrop = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  sourceAspect: number;
};

type SliderLayerProps = {
  src: string;
  alt: string;
  crop?: ImageCrop;
};

const SliderLayer = ({ src, alt, crop }: SliderLayerProps) => {
  if (!crop) {
    return <img src={src} alt={alt} draggable={false} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
  }

  const cw = crop.x1 - crop.x0;
  const ch = crop.y1 - crop.y0;
  const cropAspect = (cw / ch) * crop.sourceAspect;

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
        style={{
          width: `max(100cqw, calc(100cqh * ${cropAspect.toFixed(6)}))`,
          aspectRatio: String(cropAspect),
        }}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="absolute block max-h-none max-w-none select-none"
          style={{
            width: `${(1 / cw) * 100}%`,
            height: `${(1 / ch) * 100}%`,
            left: `${(-crop.x0 / cw) * 100}%`,
            top: `${(-crop.y0 / ch) * 100}%`,
          }}
        />
      </div>
    </div>
  );
};

interface BeforeAfterSplitSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeCrop?: ImageCrop;
  afterCrop?: ImageCrop;
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  ariaLabel?: string;
  className?: string;
}

const BeforeAfterSplitSlider = ({
  beforeSrc = "",
  afterSrc = "",
  beforeAlt = "",
  afterAlt = "",
  beforeCrop,
  afterCrop,
  beforeLabel = "Before",
  afterLabel = "After",
  initial = 50,
  ariaLabel = "Compare before and after",
  className,
}: BeforeAfterSplitSliderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const beforeBadgeRef = useRef<HTMLDivElement>(null);
  const afterBadgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current;
      const handle = handleRef.current;
      const after = afterRef.current;
      if (!wrap || !handle || !after) return;

      let percent = initial;
      let width = wrap.getBoundingClientRect().width;

      const apply = (value: number) => {
        percent = Math.min(100, Math.max(0, value));
        gsap.set(after, { clipPath: `inset(0 0 0 ${percent}%)` });
        handle.setAttribute("aria-valuenow", String(Math.round(percent)));
        if (beforeBadgeRef.current) {
          beforeBadgeRef.current.style.opacity = percent < 16 ? "0" : "1";
        }
        if (afterBadgeRef.current) {
          afterBadgeRef.current.style.opacity = percent > 84 ? "0" : "1";
        }
      };

      const setPositions = (value: number) => {
        width = wrap.getBoundingClientRect().width;
        const clamped = Math.min(100, Math.max(0, value));
        gsap.set(handle, { x: (clamped / 100) * width, left: "unset" });
        apply(clamped);
      };

      setPositions(percent);

      const [drag] = Draggable.create(handle, {
        type: "x",
        bounds: wrap,
        cursor: "ew-resize",
        activeCursor: "grabbing",
        onDrag() {
          if (width > 0) apply((this.x / width) * 100);
        },
      });

      const onPointerDown = (event: PointerEvent) => {
        if (event.target === handle || handle.contains(event.target as Node)) return;
        const rect = wrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        const nextPercent = ((event.clientX - rect.left) / rect.width) * 100;
        setPositions(nextPercent);
        drag.update();
        handle.focus({ preventScroll: true });
      };
      wrap.addEventListener("pointerdown", onPointerDown);

      const onKey = (event: KeyboardEvent) => {
        const step = event.shiftKey ? 10 : 2;
        if (event.key === "ArrowLeft") setPositions(percent - step);
        else if (event.key === "ArrowRight") setPositions(percent + step);
        else return;
        event.preventDefault();
        drag.update();
      };
      handle.addEventListener("keydown", onKey);

      const ro = new ResizeObserver(() => {
        setPositions(percent);
        drag.update();
      });
      ro.observe(wrap);

      return () => {
        ro.disconnect();
        wrap.removeEventListener("pointerdown", onPointerDown);
        handle.removeEventListener("keydown", onKey);
        drag.kill();
      };
    },
    { scope: ref, dependencies: [initial] },
  );

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[3/2] w-full cursor-ew-resize overflow-hidden rounded-[var(--radius-card)] border border-border/70 bg-card select-none",
        className,
      )}
    >
      <div className="absolute inset-0 z-0">
        <SliderLayer src={beforeSrc} alt={beforeAlt} crop={beforeCrop} />
      </div>
      <div ref={afterRef} className="absolute inset-0 z-0" style={{ clipPath: `inset(0 0 0 ${initial}%)` }}>
        <SliderLayer src={afterSrc} alt={afterAlt} crop={afterCrop} />
      </div>

      {beforeLabel && (
        <div
          ref={beforeBadgeRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 z-[1] rounded-[var(--radius)] bg-[color-mix(in_srgb,var(--deep)_82%,transparent)] px-2.5 py-1.5 backdrop-blur-sm transition-opacity duration-200"
        >
          <p className="font-mono text-[length:var(--text-label)] uppercase leading-none text-deep-foreground">{beforeLabel}</p>
        </div>
      )}

      {afterLabel && (
        <div
          ref={afterBadgeRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 z-[1] rounded-[var(--radius)] bg-accent px-2.5 py-1.5 transition-opacity duration-200"
        >
          <p className="font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{afterLabel}</p>
        </div>
      )}

      <div
        ref={handleRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={initial}
        className="group absolute bottom-0 top-0 z-[2] -ml-[1px] flex h-full w-[2px] cursor-ew-resize touch-none items-center justify-center bg-foreground shadow-[0_0_16px_rgba(0,0,0,0.65)] focus-visible:outline-none"
        style={{ left: `${initial}%` }}
      >
        <div className="relative flex size-[2.75rem] flex-none items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_6px_24px_rgba(0,0,0,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-foreground">
          <div className="absolute left-1/2 top-1/2 z-[1] h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent opacity-100 transition-all duration-[400ms] ease-[cubic-bezier(0.35,1,0.6,1)] group-hover:h-[135%] group-hover:w-[135%] group-hover:opacity-50" />
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-[1.25rem]" aria-hidden="true">
            <path
              d="M20.7931 11.5L15.2931 5.99995L16.0002 5.29285L22.3537 11.6464V12.3535L16.0002 18.7071L15.2931 18L20.793 12.5L3.20719 12.5L8.70714 18L8.00004 18.7071L1.64648 12.3535L1.64648 11.6464L8.00004 5.29285L8.70714 5.99995L3.2071 11.5L20.7931 11.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSplitSlider;
