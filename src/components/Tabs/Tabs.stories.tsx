/* @ds-generated 7f8139407268b086 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tabs (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    items: [
      { id: "overview", label: "Overview", content: "One panel per tab. Use the arrow keys to move between tabs." },
      { id: "tokens", label: "Tokens", content: "References semantic tokens only." },
      { id: "policy", label: "Policy", content: "Guards G1–G16 check this." },
    ],
    variant: "underline",
    size: "md",
    orientation: "horizontal",
    onTabChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["underline", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {
  args: { variant: "underline" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
    const tabs = canvas.getAllByRole("tab");
    if (tabs[1]) await userEvent.click(tabs[1]);
    await expect(args.onTabChange).toHaveBeenCalledWith("tokens");
  },
};

export const Pill: Story = {
  args: { variant: "pill" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    if (tabs[1]) await userEvent.click(tabs[1]);
    await expect(args.onTabChange).toHaveBeenCalledWith("tokens");
  },
};

/** Every Figma variant side by side, to compare with Figma — Variant. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["underline", "pill"] as const).map((variant) => (
        <div key={variant}>
          <div style={{ marginBottom: 8, fontWeight: 600 }}>{variant}</div>
          <Tabs {...args} variant={variant} />
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
