import { forwardRef } from "react";
import type { ReactNode, Ref } from "react";
import "./Typography.css";

export type TypographyVariant =
  | "header-22pt-regular"
  | "header-22pt-semibold"
  | "body-copy-18pt-regular"
  | "body-copy-18pt-medium"
  | "body-copy-18pt-semibold"
  | "body-copy-16pt-regular"
  | "body-copy-16pt-semibold"
  | "body-copy-16pt-regular-underlined"
  | "body-copy-14pt-regular"
  | "body-copy-14pt-semibold"
  | "body-copy-13pt-regular"
  | "body-copy-13pt-semibold"
  | "body-copy-12pt-regular"
  | "body-copy-12pt-semibold"
  | "body-copy-12pt-semibold-underlined"
  | "mirco-text-10pt-semibold";

export type TypographyAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface TypographyProps {
  children: ReactNode;
  variant?: TypographyVariant;
  as?: TypographyAs;
  id?: string;
}

export const Typography = forwardRef<HTMLElement, TypographyProps>(function Typography(
  { children, variant = "body-copy-16pt-regular", as = "span", id },
  ref,
) {
  const Tag = as;
  return (
    <Tag
      ref={ref as Ref<HTMLParagraphElement>}
      id={id}
      className={`ds-typography ds-typography--${variant}`}
      data-testid="ds-typography"
    >
      {children}
    </Tag>
  );
});
