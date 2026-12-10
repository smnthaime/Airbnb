import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Full-width — makes the button 528px wide (Figma: W Hug 528px, H Hug 55px) */
  fullWidth?: boolean;
  /** Figma: State=Loading — shows animated dots, disables interaction */
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "m", fullWidth = false, loading = false, className, children, type = "button", disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    fullWidth && "ds-button--fullwidth",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button ref={ref} type={type} className={classes} data-testid="ds-button" disabled={disabled || loading} {...rest}>
      {loading ? (
        <span className="ds-button__loader" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      ) : (
        children
      )}
    </button>
  );
});
