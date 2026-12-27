import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  label?: string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  description?: string;
};

type ServicesFieldCardsProps = {
  tag?: string;
  title?: string;
  items?: ServiceItem[];
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

const defaultItems: ServiceItem[] = [
  { label: "Forest carbon", title: "Carbon Credits Built on Measured Growth", imageSrc: photo(1072179), imageAlt: "Dark fern fronds in a forest", description: "Sensors log tree growth and soil carbon every day, so each credit traces back to measured tonnes." },
  { label: "Field emissions", title: "Real Emissions Data From Every Field", imageSrc: photo(442589), imageAlt: "Survey drone over a field at dusk", description: "Flux towers and drone passes record what each field gives off, season by season." },
  { label: "Soil health", title: "Soil Carbon Sampled, Logged and Verified", imageSrc: photo(1301856), imageAlt: "Trowel lifting dark soil", description: "Core samples go to the lab and back into one record you can show any auditor." },
  { label: "Air quality", title: "Continuous Air Readings Across Your Land", imageSrc: photo(1287075), imageAlt: "Fog over a pine forest", description: "Stations read air quality every ten seconds and flag changes the same day." },
];

const ServicesFieldCards = ({
  tag = "Our solutions",
  title = "Measuring What the Land Does Naturally",
  items = defaultItems,
  className,
}: ServicesFieldCardsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselIn = useInView(carouselRef, { once: true, margin: "0px 0px -5% 0px" });
  const carouselReady = useImageReady(carouselRef, carouselIn);
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section aria-label={title || "Services"} className={cn("relative z-[1] overflow-x-clip bg-transparent py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? "show" : "hide"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="flex flex-col items-start gap-5"
        >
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
                <div key={`${word}-${index}`} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
                  <motion.div variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + index * 0.03 }}>
                    {word}
                  </motion.div>
                </div>
              ))}
            </div>
          </h2>
        </motion.div>
      </div>

      <motion.div
        ref={carouselRef}
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={carouselIn && carouselReady ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: kit.base, ease: kit.ease }}
        className="mt-[clamp(2rem,4vw,3.5rem)]"
      >
        <SpatialCardSlider
          items={items}
          ariaLabel={title || "Services"}
          prevLabel="Prev"
          nextLabel="Next"
        />
      </motion.div>
    </section>
  );
};

export default ServicesFieldCards;
