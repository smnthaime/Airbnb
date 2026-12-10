import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Tiles.css";

export type TileType = "propertyType" | "sleepCard" | "sleepAreas";

export type TileIconName =
  | "house"
  | "apartment"
  | "uniqueSpace"
  | "hotel"
  | "bed"
  | "crib"
  | "sofa"
  | "bunkBed"
  | "doubleBed";

export interface TilesProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onClick"> {
  /** Which tile variant to render. */
  tileType: TileType;
  /** Icon to display inside the tile. */
  icon: TileIconName;
  /** Label text (propertyType only). */
  label?: string;
  /** Title text (sleepCard only). */
  title?: string;
  /** Subtitle text (sleepCard only). */
  subtitle?: string;
  /** Called when the tile is clicked. */
  onClick?: () => void;
  /** When true, the tile is dimmed and not interactive. */
  disabled?: boolean;
}

/* ── SVG glyphs ── */

const glyphs32: Record<string, React.ReactNode> = {
  house: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16V9l12-7v14" />
      <path d="M9 16v-5h6v5" />
    </g>
  ),
  apartment: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="10" height="26" rx="1" />
      <rect x="17" y="11" width="10" height="18" rx="1" />
      <path d="M6 8h1M10 8h1M6 13h1M10 13h1M6 18h1M10 18h1" />
      <path d="M20 16h1M24 16h1M20 21h1M24 21h1" />
      <path d="M7 29v-4h4v4" />
      <path d="M20 29v-4h4v4" />
    </g>
  ),
  uniqueSpace: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="28" height="18" rx="1" />
      <path d="M12 22v4M20 22v4M10 26h12" />
      <path d="M10 14h6v8h-6z" />
      <circle cx="24" cy="10" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  hotel: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="26" height="26" rx="1" />
      <path d="M3 10h26" />
      <path d="M16 3l-4 4h8l-4-4" />
      <path d="M8 16h1M12 16h1M20 16h1M24 16h1" />
      <path d="M8 21h1M12 21h1M20 21h1M24 21h1" />
      <path d="M13 29v-5h6v5" />
    </g>
  ),
  bed: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 20V10h26v10" />
      <path d="M3 14h26" />
      <path d="M7 10V6h18v4" />
      <path d="M3 20v4M29 20v4" />
    </g>
  ),
};

const glyphs24: Record<string, React.ReactNode> = {
  bed: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 16V8h20v8" />
      <path d="M2 11h20" />
      <path d="M5 8V5h14v3" />
      <path d="M2 16v3M22 16v3" />
    </g>
  ),
  crib: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4v16M21 4v16" />
      <path d="M3 8h18M3 12h18M3 16h18" />
      <path d="M6 4v16M10 4v16M14 4v16M18 4v16" />
      <path d="M1 20h22" />
    </g>
  ),
  sofa: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 16V8a2 2 0 012-2h14a2 2 0 012 2v8" />
      <path d="M3 12h18" />
      <path d="M3 16v4M21 16v4" />
      <path d="M1 20h22" />
      <path d="M7 6V4h10v2" />
    </g>
  ),
  bunkBed: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12V4h20v8" />
      <path d="M2 8h20" />
      <path d="M5 4v8M19 4v8" />
      <path d="M2 20V12h20v8" />
      <path d="M2 16h20" />
      <path d="M2 20v2M22 20v2" />
      <path d="M17 12v8" />
    </g>
  ),
  doubleBed: (
    <g stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 18V8h20v10" />
      <path d="M2 12h20" />
      <path d="M5 8V4h6v4M13 8V4h6v4" />
      <path d="M2 18v3M22 18v3" />
    </g>
  ),
};

function TileIcon({ name, size }: { name: TileIconName; size: 24 | 32 }) {
  const glyph = size === 32 ? glyphs32[name] : glyphs24[name];
  if (!glyph) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className="ds-tiles__icon"
      aria-hidden
      focusable="false"
    >
      {glyph}
    </svg>
  );
}

/**
 * Tiles — three tile variants from the Airbnb UI Kit:
 * - **propertyType**: 166×123 card with icon + label (e.g. "House")
 * - **sleepCard**: 207×143 card with icon + title + subtitle (e.g. "Bedroom 1 / 1 queen bed")
 * - **sleepAreas**: 24×24 icon-only tile
 */
export const Tiles = forwardRef<HTMLDivElement, TilesProps>(function Tiles(
  {
    tileType,
    icon,
    label,
    title,
    subtitle,
    onClick,
    disabled = false,
    className,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-tiles",
    `ds-tiles--${tileType}`,
    disabled ? "ds-tiles--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const isClickable = !!onClick && !disabled;

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-tiles"
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onClick={isClickable ? onClick : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      {...rest}
    >
      <TileIcon name={icon} size={tileType === "sleepAreas" ? 24 : 32} />

      {tileType === "propertyType" && label && (
        <span className="ds-tiles__label">{label}</span>
      )}

      {tileType === "sleepCard" && (
        <div className="ds-tiles__sleep-content">
          {title && <span className="ds-tiles__title">{title}</span>}
          {subtitle && <span className="ds-tiles__subtitle">{subtitle}</span>}
        </div>
      )}
    </div>
  );
});
