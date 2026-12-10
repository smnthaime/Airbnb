import { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./Tabs.css";
import { useText } from "../../lib/i18n";

export type TabsVariant = "underline" | "pill";
export type TabsSize = "sm" | "md";
export type TabsOrientation = "horizontal" | "vertical";

export interface TabItem {
  id: string;
  label: string;
  /** Optional icon shown in underline variant (Figma: Dome icon). */
  icon?: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Variant — "underline" (icon + label + underline) or "pill" (rounded container) */
  variant?: TabsVariant;
  /** Figma: Size */
  size?: TabsSize;
  /** Figma: Orientation */
  orientation?: TabsOrientation;
  items?: TabItem[];
  defaultTab?: string;
  /** Called with the tab's id when the selected tab changes. It isn't named onChange because that name belongs to the native DOM event. */
  onTabChange?: (id: string) => void;
  label?: string;
  children?: ReactNode;
}

/**
 * A row of tabs that switches between panels of content.
 *
 * Follows the WAI-ARIA tabs pattern and uses a **roving tabindex**: one press of the Tab key moves
 * into the whole tab list, and inside it the arrow keys move between tabs. With 10 tabs, nobody has to press Tab 10 times.
 * The arrow direction follows orientation (←→ when horizontal, ↑↓ when vertical).
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { variant = "underline", size = "md", orientation = "horizontal", items = [], defaultTab, onTabChange, label: labelProp, className, children, ...rest },
  ref,
) {
  const t = useText();
  const label = labelProp ?? t.tabs;
  const base = useId();
  const first = items.find((t) => !t.disabled)?.id ?? "";
  const [active, setActive] = useState(defaultTab ?? first);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActive(id);
    onTabChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
    if (!usable.length) return;
    const at = usable.indexOf(index);
    const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    let target: number | undefined;
    if (e.key === nextKey) target = usable[(at + 1) % usable.length];
    else if (e.key === prevKey) target = usable[(at - 1 + usable.length) % usable.length];
    else if (e.key === "Home") target = usable[0];
    else if (e.key === "End") target = usable[usable.length - 1];
    if (target === undefined) return;
    e.preventDefault();
    const item = items[target];
    if (!item) return;
    select(item.id);
    tabs.current[target]?.focus();
  };

  const classes = ["ds-tabs", `ds-tabs--${variant}`, `ds-tabs--${size}`, `ds-tabs--${orientation}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-tabs" {...rest}>
      <div role="tablist" aria-label={label} aria-orientation={orientation} className="ds-tabs__list">
        {items.map((item, i) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${base}-t-${item.id}`}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              className="ds-tabs__tab"
              aria-selected={selected}
              aria-controls={`${base}-p-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {item.icon && <span className="ds-tabs__icon">{item.icon}</span>}
              <span className="ds-tabs__label">{item.label}</span>
            </button>
          );
        })}
      </div>

      {items.map((item) =>
        item.content ? (
          <div
            key={item.id}
            role="tabpanel"
            id={`${base}-p-${item.id}`}
            aria-labelledby={`${base}-t-${item.id}`}
            className="ds-tabs__panel"
            hidden={item.id !== active}
            tabIndex={0}
          >
            {item.content}
          </div>
        ) : null,
      )}
      {children}
    </div>
  );
});
