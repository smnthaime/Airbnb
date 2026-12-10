import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";
import { TextInput } from "../TextInput/TextInput";

export type NavigationVariant = "main" | "compact" | "expanded";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Figma: variant — main, compact, or expanded layout */
  variant?: NavigationVariant;
  /** Logo image URL */
  logoUrl?: string;
  /** Called when search button is clicked */
  onSearch?: () => void;
  /** Called when "Become a Host" is clicked */
  onBecomeHost?: () => void;
  /** Called when language button is clicked */
  onLanguageClick?: () => void;
  /** Called when menu button is clicked */
  onMenuClick?: () => void;
  children?: ReactNode;
}

/**
 * Navigation bar that helps users move between different pages or sections.
 *
 * Three variants from the Airbnb UI Kit:
 * - **main**: Full header with logo, search pill, and right-side actions
 * - **compact**: Smaller layout for limited space
 * - **expanded**: Medium layout with more content
 */
export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "main", logoUrl, onSearch, onBecomeHost, onLanguageClick, onMenuClick, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-navigation",
    `ds-navigation--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {variant === "main" && (
        <>
          <div className="ds-navigation__left">
            {logoUrl ? (
              <img className="ds-navigation__logo" src={logoUrl} alt="Airbnb" />
            ) : (
              <div className="ds-navigation__logo-placeholder">Airbnb</div>
            )}
          </div>

          <div className="ds-navigation__center">
            <div className="ds-navigation__search-pill">
              <div className="ds-navigation__search-field">
                <TextInput placeholder="Anywhere" readOnly aria-label="Search destination" />
              </div>
              <div className="ds-navigation__divider" />
              <div className="ds-navigation__search-field">
                <TextInput placeholder="Any week" readOnly aria-label="Check-in date" />
              </div>
              <div className="ds-navigation__divider" />
              <div className="ds-navigation__search-field ds-navigation__search-field--muted">
                <TextInput placeholder="Add guests" readOnly aria-label="Number of guests" />
              </div>
              <button
                type="button"
                className="ds-navigation__search-button"
                onClick={onSearch}
                aria-label="Search"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
            </div>
          </div>

          <div className="ds-navigation__right">
            <button type="button" className="ds-navigation__link" onClick={onBecomeHost}>
              Become a Host
            </button>
            <button type="button" className="ds-navigation__icon-button" onClick={onLanguageClick} aria-label="Language">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden focusable="false">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
            <button type="button" className="ds-navigation__menu-button" onClick={onMenuClick} aria-label="Menu">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden focusable="false">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
              <span className="ds-navigation__profile">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="#717171" aria-hidden focusable="false">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </span>
            </button>
          </div>
        </>
      )}

      {variant === "compact" && (
        <div className="ds-navigation__compact">
          <span>Compact Navigation</span>
        </div>
      )}

      {variant === "expanded" && (
        <div className="ds-navigation__expanded">
          <span>Expanded Navigation</span>
        </div>
      )}

      {children}
    </nav>
  );
});
