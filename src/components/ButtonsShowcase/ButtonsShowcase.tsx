import type { MouseEvent } from "react";
import { Button } from "../Button";
import "./ButtonsShowcase.css";

const STATES = ["default", "hover", "pressed", "focus", "loading", "disabled"] as const;
const SIZES = ["fullWidth", "small"] as const;
const VARIANTS = [
  { value: "primary" as const, label: "Primary Buttons" },
  { value: "secondary" as const, label: "Secondary Buttons" },
  { value: "tertiary" as const, label: "Tertiary Buttons" },
];

export interface ButtonsShowcaseProps {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function ButtonsShowcase({ onClick }: ButtonsShowcaseProps) {
  return (
    <section className="ds-buttons-showcase" data-testid="ds-buttons-showcase">
      <h2 className="ds-buttons-showcase__title">Buttons</h2>
      <p className="ds-buttons-showcase__description">
        A button is a UI element that allows the user to initiate an action or command when clicked.
      </p>

      {/* Column headers */}
      <div className="ds-buttons-showcase__headers">
        <span />
        {STATES.map((state) => (
          <span key={state} className="ds-buttons-showcase__header">
            {state.charAt(0).toUpperCase() + state.slice(1)}
          </span>
        ))}
      </div>

      {VARIANTS.map(({ value: variant, label }) => (
        <div key={variant} className="ds-buttons-showcase__group">
          <h3 className="ds-buttons-showcase__group-title">{label}</h3>

          {SIZES.map((size) => (
            <div key={size} className="ds-buttons-showcase__row">
              <span className="ds-buttons-showcase__row-label">
                {size === "fullWidth" ? "Full-width" : "Small"}
              </span>
              {STATES.map((state) => (
                <div
                  key={state}
                  className={`ds-buttons-showcase__cell ds-buttons-showcase__cell--${state}`}
                >
                  <Button
                    variant={variant}
                    size={size === "fullWidth" ? "l" : "s"}
                    loading={state === "loading"}
                    disabled={state === "disabled"}
                    onClick={onClick}
                  >
                    Button
                  </Button>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
