"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";
import Media from "@/components/kit/Media";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  label?: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const Chevron = ({ flip, tone }: { flip?: boolean; tone: string }) => (
  <div aria-hidden="true" className={cn("grid size-[1.25rem] shrink-0 place-items-center rounded-[calc(var(--radius)*0.5)]", tone)}>
    <svg viewBox="0 0 12 12" className={cn("size-[0.625rem]", flip && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  </div>
);

const SpatialCardSlider = ({
  items,
  curve = 30,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Services carousel",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length || !total) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer = autoplay > 0 && !reduce
      ? window.setInterval(() => {
          if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
        }, autoplay * 1000)
      : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  if (!total) return null;

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goRef.current(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            goRef.current(1);
          }
        }}
        className={cn("flex w-full flex-col items-center gap-[clamp(1.75rem,4svh,2.75rem)] overflow-x-clip", className)}
      >
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center py-[clamp(1rem,3svh,2.25rem)] [perspective:120em] data-[dragging=true]:cursor-grabbing"
        >
          {cards.map((item, i) => {
            const logicalIndex = i % total;
            return (
              <div
                key={`${item.title}-${i}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                aria-hidden={logicalIndex !== active || i >= total ? true : undefined}
                className="kit-card flex w-[16.5rem] flex-col gap-[1rem] self-stretch border border-border p-[0.75rem] pb-[1.25rem] will-change-transform [grid-area:1/1] sm:w-[19rem] md:w-[22.5rem] lg:w-[24rem]"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[var(--radius)] bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    draggable={false}
                    loading={i < total ? "eager" : "lazy"}
                    decoding="async"
                    className="pointer-events-none absolute inset-0 size-full object-cover"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <p
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.375rem] py-[0.25rem] font-mono text-[length:0.6875rem] uppercase leading-none text-accent-foreground"
                  >
                    {String(logicalIndex + 1).padStart(2, "0")}{item.label ? ` / ${item.label}` : ""}
                  </p>
                </div>
                <div data-effect-copy className="flex flex-1 flex-col gap-[0.5rem] px-[0.25rem] text-left">
                  <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-pretty font-sans text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-[1rem] px-[var(--gutter)] sm:gap-[1.5rem]">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            className="btn-secondary gap-[0.75rem] pl-[0.625rem]"
          >
            <Chevron flip tone="bg-accent text-accent-foreground" />
            <span className="btn-label">{prevLabel}</span>
          </button>

          <div className="order-last flex basis-full items-center justify-center sm:order-none sm:basis-auto">
            {items.map((item, i) => (
              <button
                key={`${item.title}-dot-${i}`}
                type="button"
                aria-label={item.title}
                aria-current={i === active ? true : undefined}
                onClick={() => goToRef.current(i)}
                className="group flex min-h-[2.75rem] min-w-[2.25rem] cursor-pointer items-center justify-center rounded-full px-[0.375rem] py-[1rem]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-[0.45rem] rounded-full transition-[width,background-color] duration-[var(--dur-fast)] ease-[var(--ease-out)]",
                    i === active ? "w-[1.5rem] bg-accent" : "w-[0.45rem] bg-foreground/25 group-hover:bg-foreground/50",
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            className="btn-primary gap-[0.75rem] pr-[0.625rem]"
          >
            <span className="btn-label">{nextLabel}</span>
            <Chevron tone="bg-deep text-deep-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpatialCardSlider;
