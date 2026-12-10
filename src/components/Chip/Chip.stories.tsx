import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Chip } from "./Chip";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=238-3324&m=dev";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A chip represents a small, manageable piece of information or data, such as a tag, keyword, or selected item." } },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Default Chip variants ── */

export const Default: Story = {
  args: {
    variant: "default",
    children: "1",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toBeInTheDocument();
    await expect(canvas.getByText("1")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    variant: "default",
    children: "1",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toBeDisabled();
  },
};

export const Focused: Story = {
  args: {
    variant: "default",
    children: "1",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    chip.focus();
  },
};

export const Selected: Story = {
  args: {
    variant: "default",
    children: "1",
    selected: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toBeInTheDocument();
    await expect(canvas.getByText("1")).toBeInTheDocument();
  },
};

/* ── Map Chip variants ── */

export const Map: Story = {
  args: {
    variant: "map",
    children: "$99",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toBeInTheDocument();
    await expect(canvas.getByText("$99")).toBeInTheDocument();
  },
};

export const MapSelected: Story = {
  args: {
    variant: "map",
    children: "$99",
    selected: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toBeInTheDocument();
    await expect(canvas.getByText("$99")).toBeInTheDocument();
  },
};

export const MapDisabled: Story = {
  args: {
    variant: "map",
    children: "$99",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await expect(chip).toBeInTheDocument();
    await expect(chip).toBeDisabled();
  },
};

export const MapFavorited: Story = {
  args: {
    variant: "map",
    children: "$99",
    favorited: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toBeInTheDocument();
    await expect(canvas.getByText("$99")).toBeInTheDocument();
  },
};
