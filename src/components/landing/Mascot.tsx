interface MascotProps {
  /** Dateiname ohne Endung, z. B. "felix-wave" (liegt in /public/mascots/) */
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Rendert ein Felix-Motiv aus /public/mascots/ mit @2x-srcset.
 * Alle Motive sind WebP; die Cutouts haben echten Alpha-Kanal.
 *
 * Bewusst ohne Float-Animation: die schwebenden Maskottchen haben auf der
 * Landing unruhig gewirkt. Nicht wieder einbauen.
 */
// Intrinsische Maße der 1x-Dateien (public/mascots), damit der Browser Platz reserviert (CLS).
const MASSE: Record<string, [number, number]> = {
  "bundle-duo": [1016, 589],
  "felix-34-t": [360, 448],
  "felix-boxes": [480, 597],
  "felix-cheer": [320, 339],
  "felix-hero-desk": [460, 424],
  "felix-mood-cheer": [360, 381],
  "felix-mood-nudge": [360, 536],
  "felix-mood-overwhelmed": [360, 287],
  "felix-mood-ready": [360, 584],
  "felix-mood-slump": [360, 242],
  "felix-mood-working": [360, 332],
  "felix-paperstack": [460, 367],
  "felix-present": [480, 597],
  "felix-pricecard": [420, 681],
  "felix-roadmap": [400, 595],
  "felix-wave": [440, 466],
};

export const Mascot = ({
  name,
  alt,
  className = "",
  priority = false,
}: MascotProps) => (
  <img
    src={`/mascots/${name}.webp`}
    srcSet={`/mascots/${name}.webp 1x, /mascots/${name}@2x.webp 2x`}
    alt={alt}
    width={MASSE[name]?.[0]}
    height={MASSE[name]?.[1]}
    loading={priority ? "eager" : "lazy"}
    // React 18 kennt fetchPriority nicht (Konsolenwarnung), das HTML-Attribut
    // deshalb klein durchreichen.
    {...(priority ? { fetchpriority: "high" } : {})}
    decoding="async"
    className={`object-contain ${className}`}
  />
);
