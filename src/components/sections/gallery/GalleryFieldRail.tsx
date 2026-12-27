import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import CornerTicks from "@/components/kit/CornerTicks";
import { useKitMotion } from "@/components/kit/kitMotion";
import BeforeAfterSplitSlider, { type ImageCrop } from "@/components/library/osmo/gallery/BeforeAfterSplitSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FieldItem = {
  title?: string;
  readout?: string;
  imageSrc: string;
  imageAlt?: string;
  portrait?: boolean;
  staticImage?: boolean;
};

export type ComparisonItem = {
  title: string;
  readout?: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeCrop?: ImageCrop;
  afterCrop?: ImageCrop;
  beforeLabel?: string;
  afterLabel?: string;
};

type GalleryFieldRailProps = {
  tag?: string;
  title?: string;
  comparisons?: ComparisonItem[];
  items?: FieldItem[];
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const defaultItems: FieldItem[] = [
  { title: "Sunlight in an old forest", readout: "Plot 12", imageSrc: photo(167698) },
  { title: "Drone over a field", readout: "0.57 ppm CH4", imageSrc: photo(2100075) },
  { title: "Oak canopy at dawn", readout: "-8.3 tCO2e", imageSrc: photo(1632790) },
  { title: "Seedling on the forest floor", readout: "24 sites", imageSrc: photo(2091409) },
  { title: "Lake shore after rain", readout: "412.6 ppm CO2", imageSrc: photo(1450082) },
  { title: "Seedling in dark soil", readout: "3.1% SOC", imageSrc: photo(1002703) },
];

const SHAPES = [
  "h-[min(50svh,30rem)] aspect-[3/4] -translate-y-[4svh]",
  "h-[min(38svh,23rem)] aspect-square translate-y-[6svh]",
  "h-[min(34svh,20rem)] aspect-[3/2] -translate-y-[2svh]",
  "h-[min(44svh,26rem)] aspect-[4/5] translate-y-[3svh]",
];

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={cn("size-[1rem]", flip && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);

const Readout = ({ text, play, delay }: { text: string; play: boolean; delay: number }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    const match = text.match(/^(-?)(\d+(?:\.\d+)?)(.*)$/);
    if (!node || !match || !play) return;
    const [, sign, number, unit] = match;
    const target = Number(number);
    const decimals = number.includes(".") ? number.split(".")[1].length : 0;
    const controls = animate(0, target, {
      duration: 0.9,
      delay,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (value) => {
        node.textContent = `${sign}${value.toFixed(decimals)}${unit}`;
      },
    });
    return () => controls.stop();
  }, [play, text, delay]);

  return (
    <p ref={ref} className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none tabular-nums text-accent-foreground">
      {text}
    </p>
  );
};

const PORTRAIT_OFFSETS = [
  "-translate-y-[4svh]",
  "translate-y-[4svh]",
  "-translate-y-[2svh]",
  "translate-y-[3svh]",
];

const FieldTile = ({ item, index }: { item: FieldItem; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const on = Boolean(reduce) || inView;
  const shapeClass = item.portrait
    ? cn("h-[min(50svh,30rem)] aspect-[3/4]", PORTRAIT_OFFSETS[index % PORTRAIT_OFFSETS.length])
    : SHAPES[index % SHAPES.length];

  return (
    <div ref={ref} className={cn("relative", shapeClass)}>
      <div aria-hidden="true" className="absolute -inset-2.5">
        <CornerTicks show={on} />
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-[var(--radius-image)]">
        <motion.div
          initial={reduce ? false : { scale: item.staticImage ? 1 : 1.06 }}
          animate={on ? { scale: 1 } : undefined}
          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.35 }}
          className="absolute inset-0"
        >
          <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title ?? ""} strength={item.staticImage ? 0 : 0.1} className="aspect-auto h-full rounded-none" />
        </motion.div>
        {item.readout && (
          <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-[var(--radius)] bg-accent px-1.5 py-1">
            <Readout text={item.readout} play={on && !reduce} delay={0.5} />
          </div>
        )}
      </div>
    </div>
  );
};

const ComparisonShowcase = ({ comparisons }: { comparisons: ComparisonItem[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(cardRef, { once: true, amount: 0.15 });
  const on = Boolean(reduce) || inView;
  const safeIndex = Math.min(activeIndex, comparisons.length - 1);
  const active = comparisons[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + comparisons.length) % comparisons.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % comparisons.length);
  };

  return (
    <div className="mx-auto mt-[clamp(2rem,4vw,3.5rem)] w-[var(--container)]">
      <div ref={cardRef} className="relative mx-auto w-full max-w-[68rem] p-[0.5rem]">
        <CornerTicks show={on} />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={on ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="kit-card flex flex-col gap-[clamp(1rem,2vw,1.5rem)] p-[clamp(1rem,2.4vw,1.75rem)]"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 flex-col items-start gap-3">
              {active.readout && (
                <p className="w-fit whitespace-nowrap rounded-[calc(var(--radius)*0.5)] bg-accent px-[0.5rem] py-[0.3rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">
                  {active.readout}
                </p>
              )}
              <h3 className="text-balance text-[length:var(--text-body-lg)] leading-[1.08] tracking-[-0.03em] [overflow-wrap:anywhere] lg:text-[length:var(--text-h3)]">
                {active.title}
              </h3>
            </div>

            {comparisons.length > 1 && (
              <div className="flex shrink-0 items-center gap-[0.75rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase tabular-nums leading-none text-muted-foreground">
                  {String(safeIndex + 1).padStart(2, "0")} / {String(comparisons.length).padStart(2, "0")}
                </p>
                <div className="flex items-center gap-[0.5rem]">
                  <button
                    type="button"
                    aria-label="Previous remodel"
                    onClick={handlePrev}
                    className="grid size-[2.5rem] place-items-center rounded-full border border-foreground text-foreground transition-[opacity,background-color,color] duration-300 hover:bg-foreground hover:text-background"
                  >
                    <Arrow flip />
                  </button>
                  <button
                    type="button"
                    aria-label="Next remodel"
                    onClick={handleNext}
                    className="grid size-[2.5rem] place-items-center rounded-full border border-foreground text-foreground transition-[opacity,background-color,color] duration-300 hover:bg-foreground hover:text-background"
                  >
                    <Arrow />
                  </button>
                </div>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.title}-${safeIndex}`}
              initial={reduce ? false : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0.35 }}
              transition={{ duration: 0.25, ease: kit.ease }}
              className="w-full"
            >
              <BeforeAfterSplitSlider
                beforeSrc={active.beforeSrc}
                afterSrc={active.afterSrc}
                beforeAlt={active.beforeAlt ?? `${active.title} before`}
                afterAlt={active.afterAlt ?? `${active.title} after`}
                beforeCrop={active.beforeCrop}
                afterCrop={active.afterCrop}
                beforeLabel={active.beforeLabel ?? "Before"}
                afterLabel={active.afterLabel ?? "After"}
                initial={50}
                ariaLabel={`Compare before and after: ${active.title}`}
                className="aspect-[3/2] sm:aspect-[16/10] rounded-[var(--radius)]"
              />
            </motion.div>
          </AnimatePresence>

          {comparisons.length > 1 && (
            <div className="grid w-full grid-cols-1 gap-[0.75rem] sm:grid-cols-2">
              {comparisons.map((item, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={`${item.title}-${idx}`}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "flex min-w-0 items-center gap-[0.875rem] rounded-[var(--radius)] border px-[1rem] py-[0.75rem] text-left transition-colors duration-[var(--dur-fast)]",
                      selected
                        ? "border-accent bg-accent/15 text-foreground"
                        : "border-border bg-background/40 text-muted-foreground hover:border-foreground/50 hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-[2rem] shrink-0 place-items-center rounded-full font-mono text-[length:var(--text-label)] tabular-nums leading-none transition-colors duration-[var(--dur-fast)]",
                        selected ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-[length:var(--text-small)] font-medium leading-[1.2]">{item.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const GalleryFieldRail = ({
  tag = "In the field",
  title = "The Ground Truth Behind Every Number",
  comparisons,
  items = defaultItems,
  className,
}: GalleryFieldRailProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);
  const hasComparisons = Boolean(comparisons && comparisons.length > 0);

  const header = (
    <motion.div initial={reduce ? "show" : "hide"} whileInView="show" viewport={{ once: true }} className="flex flex-col items-start gap-5">
      {tag && (
        <motion.div
          variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
          transition={{ duration: 0.4, ease: kit.ease }}
          className="rounded-[var(--radius)] bg-accent px-1.5 py-1"
        >
          <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{tag}</p>
        </motion.div>
      )}
      <h2 className="max-w-[13em] text-[length:var(--text-h1)] [overflow-wrap:anywhere]">
        <p className="sr-only">{title}</p>
        <div aria-hidden="true">
          {words.map((word, index) => (
            <div key={index} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
              <motion.div variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + index * 0.03 }}>
                {word}
              </motion.div>
            </div>
          ))}
        </div>
      </h2>
    </motion.div>
  );

  return (
    <section
      aria-label={title || "In the field"}
      data-scene
      className={cn(
        "relative z-[1] overflow-x-clip bg-transparent text-foreground",
        hasComparisons ? "pt-[var(--section-space)] pb-[var(--section-space)]" : "pb-[var(--section-space)]",
        className,
      )}
    >
      {hasComparisons && comparisons && (
        <>
          <div className="mx-auto w-[var(--container)]">{header}</div>
          <ComparisonShowcase comparisons={comparisons} />
        </>
      )}

      <HorizontalScrollSection
        compact
        progress={false}
        header={hasComparisons ? undefined : header}
        headerClassName="w-[var(--container)] max-w-none px-0"
        bodyClassName={hasComparisons ? "mt-0" : undefined}
        trackClassName="items-center gap-[clamp(1.5rem,3vw,3rem)] px-[calc((100vw-var(--container))/2+0.75rem)] py-[6svh]"
      >
        {items.map((item, index) => (
          <FieldTile key={`${item.imageSrc}-${index}`} item={item} index={index} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default GalleryFieldRail;
