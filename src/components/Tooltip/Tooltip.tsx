import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tooltip.css";

export type TooltipAlign = "top" | "bottom" | "left" | "right";
export type TooltipVariant = "light" | "dark";

export interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: Align — arrow position */
  align?: TooltipAlign;
  /** Figma: light/dark variant */
  variant?: TooltipVariant;
  /** Optional title shown in semibold above the description. */
  title?: string;
  /** The description shown in the bubble. */
  label?: string;
  /** When provided, shows a close button and calls this when closed. */
  onClose?: () => void;
  /** Controlled open state. When omitted, tooltip manages its own state. */
  open?: boolean;
  /** The element that triggers the tooltip. */
  children?: ReactNode;
}

/**
 * A tooltip displays additional, contextual information about a specific element
 * when the user clicks on it. Supports light/dark variants, arrow positions,
 * optional title, and optional close button.
 *
 * Click the anchor to open. Close via X button, Escape key, or clicking outside.
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  {
    align = "top",
    variant = "light",
    title,
    label,
    onClose,
    open: controlledOpen,
    className,
    children,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [internalOpen, setInternalOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (value: boolean) => {
      if (!isControlled) setInternalOpen(value);
    },
    [isControlled],
  );

  const close = useCallback(() => {
    setOpen(false);
    onClose?.();
  }, [setOpen, onClose]);

  const toggle = useCallback(() => {
    setOpen(!isOpen);
  }, [isOpen, setOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return undefined;
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isOpen, close]);

  const classes = [
    "ds-tooltip",
    `ds-tooltip--${align}`,
    `ds-tooltip--${variant}`,
    isOpen ? "ds-tooltip--open" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={(node) => {
        wrapperRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={classes}
      data-testid="ds-tooltip"
      {...rest}
    >
      <div
        className="ds-tooltip__anchor"
        onClick={toggle}
        role="button"
        tabIndex={0}
        aria-describedby={label ? id : undefined}
        aria-expanded={isOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
      >
        {children}
      </div>

      {isOpen && (label || title) ? (
        <div id={id} role="tooltip" className="ds-tooltip__bubble">
          <div className="ds-tooltip__arrow" />
          {(title || onClose) && (
            <div className="ds-tooltip__header">
              {title && <span className="ds-tooltip__title">{title}</span>}
              {onClose && (
                <button
                  type="button"
                  className="ds-tooltip__close"
                  aria-label="Close tooltip"
                  onClick={(e) => {
                    e.stopPropagation();
                    close();
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden
                    focusable="false"
                  >
                    <path
                      d="M4 4l8 8M12 4l-8 8"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
          {label && <p className="ds-tooltip__label">{label}</p>}
        </div>
      ) : null}
    </div>
  );
});
