import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export type ChipVariant = "default" | "map";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: state — Default chip or Map chip */
  variant?: ChipVariant;
  /** Figma: selected state — solid dark fill, white text */
  selected?: boolean;
  /** Figma: favorited state — shows heart icon on map chip */
  favorited?: boolean;
  children?: ReactNode;
}

/**
 * A chip represents a small, manageable piece of information or data.
 *
 * Two variants from the Airbnb UI Kit:
 * - **default**: bordered pill for filters/categories.
 * - **map**: shadow pill for map price tags.
 *
 * Shared states: selected (dark fill, white text), disabled (muted), focused (double ring).
 * Map chip also supports favorited (pink heart icon).
 */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { variant = "default", selected = false, favorited = false, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    `ds-chip--${variant}`,
    selected ? "ds-chip--selected" : undefined,
    favorited ? "ds-chip--favorited" : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chip"
      {...rest}
    >
      {children}
      {favorited && (
        <svg
          className="ds-chip__heart"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="var(--color-primary)"
          aria-hidden
          focusable="false"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}
    </button>
  );
});
