import { forwardRef, type ForwardRefExoticComponent, type RefAttributes, type SVGProps } from "react";

/**
 * Basis aller Icons unter `@/components/icons/gx` (Phosphor, MIT; Raster 256).
 * Verhält sich an der Aufrufstelle wie die früheren Icons: Standardgröße 24, Größe per `size` oder Klasse
 * (`h-4 w-4`), Farbe über die Textfarbe. Ohne eigene Beschriftung ist das Icon für Screenreader versteckt.
 */
export type GxIconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string;
  /** Ohne Wirkung – nur damit ältere Aufrufstellen weiter passen. */
  absoluteStrokeWidth?: boolean;
};
export type GxIcon = ForwardRefExoticComponent<GxIconProps & RefAttributes<SVGSVGElement>>;

type Pfad = string | readonly [d: string, deckkraft: number];

// Eine fill-Klasse am Icon (fill-current, fill-warning …) meint die gefüllte Form, z. B. Bewertungssterne.
const FILL_KLASSE = /(?:^|\s)fill-(?!none)/;

export function icon(name: string, pfade: readonly Pfad[], voll?: string): GxIcon {
  const Icon = forwardRef<SVGSVGElement, GxIconProps>(
    ({ size = 24, className, strokeWidth: _strich, absoluteStrokeWidth: _abs, children, ...rest }, ref) => {
      const gefuellt = voll !== undefined && typeof className === "string" && FILL_KLASSE.test(className);
      const beschriftet = rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined || rest.role !== undefined;
      return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 256 256"
          fill="currentColor"
          aria-hidden={beschriftet ? undefined : true}
          className={className}
          {...rest}
        >
          {gefuellt ? (
            <path d={voll} />
          ) : (
            pfade.map((p, i) => (typeof p === "string" ? <path key={i} d={p} /> : <path key={i} d={p[0]} opacity={p[1]} />))
          )}
          {children}
        </svg>
      );
    },
  );
  Icon.displayName = name;
  return Icon;
}
