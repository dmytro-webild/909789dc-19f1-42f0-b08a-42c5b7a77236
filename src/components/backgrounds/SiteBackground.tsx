import BeamsBackground from "@/components/backgrounds/BeamsBackground";

const GRAIN_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 52% at 14% 18%, color-mix(in srgb, var(--accent) 18%, transparent) 0%, transparent 72%), radial-gradient(58% 48% at 88% 78%, color-mix(in srgb, var(--accent) 13%, transparent) 0%, transparent 74%), radial-gradient(85% 65% at 50% 0%, color-mix(in srgb, var(--foreground) 8%, transparent) 0%, transparent 68%), linear-gradient(180deg, color-mix(in srgb, var(--deep), black 28%) 0%, var(--background) 44%, color-mix(in srgb, var(--deep), black 14%) 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--foreground) 5.5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 5.5%, transparent) 1px, transparent 1px)",
          backgroundSize: "5.5rem 5.5rem",
          maskImage: "radial-gradient(ellipse 90% 80% at 50% 45%, #000 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 45%, #000 0%, transparent 100%)",
        }}
      />
      <BeamsBackground className="absolute inset-0 z-0" lines={36} beams={28} />
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
        style={{ backgroundImage: GRAIN_URL }}
      />
    </div>
  );
}
