import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "cancelation" | "propertyHighlight";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: property1 — Cancelation or Property Highlight */
  variant?: CalloutVariant;
  /** Title text (cancelation variant). */
  title?: string;
  /** Status text (cancelation variant), e.g. "CANCELED". */
  status?: string;
  /** Stay name (cancelation variant). */
  stayName?: string;
  /** Reservation code (cancelation variant). */
  reservationCode?: string;
  /** Message text (propertyHighlight variant). */
  message?: ReactNode;
  children?: ReactNode;
}

/**
 * A callout that highlights specific information.
 *
 * Two variants from the Airbnb UI Kit:
 * - **cancelation**: shows reservation status with a gray image placeholder.
 * - **propertyHighlight**: shows a message with a diamond icon.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant = "cancelation",
    title,
    status,
    stayName,
    reservationCode,
    message,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-callout",
    `ds-callout--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {variant === "cancelation" && (
        <div className="ds-callout__cancelation">
          {title && <p className="ds-callout__title">{title}</p>}
          <div className="ds-callout__reservation">
            <div className="ds-callout__image-placeholder" aria-hidden />
            <div className="ds-callout__reservation-info">
              {status && <p className="ds-callout__status">{status}</p>}
              <div className="ds-callout__stay-info">
                {stayName && <p className="ds-callout__stay-name">{stayName}</p>}
                {reservationCode && (
                  <p className="ds-callout__reservation-code">
                    Reservation code: {reservationCode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "propertyHighlight" && (
        <div className="ds-callout__highlight">
          <p className="ds-callout__message">{message}</p>
          <div className="ds-callout__diamond" aria-hidden>
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden focusable="false">
              <path d="M16 2L4 12l12 18 12-18L16 2z" fill="#F6D7DF" stroke="#D03660" strokeWidth="2" strokeLinejoin="round" />
              <path d="M4 12h24M16 2l-6 10 6 18 6-18-6-10z" stroke="#D03660" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}

      {children}
    </div>
  );
});
