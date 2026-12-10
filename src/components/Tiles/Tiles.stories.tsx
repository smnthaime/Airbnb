import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { Tiles } from "./Tiles";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-2115";

const meta = {
  title: "Components/Tiles",
  component: Tiles,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    backgrounds: { default: "neutral-01" },
    docs: { description: { component: "Tiles represent single, rectangular items in a grid or matrix — Property Type, Sleep Card, and Sleep Areas variants from the Airbnb UI Kit." } },
  },
  args: {
    onClick: fn(),
  },
  argTypes: {
    tileType: {
      control: "select",
      options: ["propertyType", "sleepCard", "sleepAreas"],
    },
    icon: {
      control: "select",
      options: ["house", "apartment", "uniqueSpace", "hotel", "bed", "crib", "sofa", "bunkBed", "doubleBed"],
    },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Tiles>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Property Type tiles ── */

export const PropertyTypeHouse: Story = {
  args: {
    tileType: "propertyType",
    icon: "house",
    label: "House",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("House")).toBeInTheDocument();
  },
};

export const PropertyTypeApartment: Story = {
  args: {
    tileType: "propertyType",
    icon: "apartment",
    label: "Apartment",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("Apartment")).toBeInTheDocument();
  },
};

export const PropertyTypeUniqueSpace: Story = {
  args: {
    tileType: "propertyType",
    icon: "uniqueSpace",
    label: "Unique space",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("Unique space")).toBeInTheDocument();
  },
};

export const PropertyTypeHotel: Story = {
  args: {
    tileType: "propertyType",
    icon: "hotel",
    label: "Hotel",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("Hotel")).toBeInTheDocument();
  },
};

/* ── Sleep Card ── */

export const SleepCard: Story = {
  args: {
    tileType: "sleepCard",
    icon: "bed",
    title: "Bedroom 1",
    subtitle: "1 queen bed",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("Bedroom 1")).toBeInTheDocument();
    await expect(canvas.getByText("1 queen bed")).toBeInTheDocument();
  },
};

/* ── Sleep Areas icons ── */

export const SleepAreasBed: Story = {
  args: {
    tileType: "sleepAreas",
    icon: "bed",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
  },
};

export const SleepAreasCrib: Story = {
  args: {
    tileType: "sleepAreas",
    icon: "crib",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
  },
};

export const SleepAreasSofa: Story = {
  args: {
    tileType: "sleepAreas",
    icon: "sofa",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
  },
};

export const SleepAreasBunkBed: Story = {
  args: {
    tileType: "sleepAreas",
    icon: "bunkBed",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
  },
};

export const SleepAreasDoubleBed: Story = {
  args: {
    tileType: "sleepAreas",
    icon: "doubleBed",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
  },
};

/* ── States ── */

export const Disabled: Story = {
  args: {
    tileType: "propertyType",
    icon: "house",
    label: "House",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await expect(tile).toBeInTheDocument();
    await expect(tile).toHaveAttribute("aria-disabled", "true");
  },
};

/* ── Click interaction ── */

export const Clickable: Story = {
  args: {
    tileType: "propertyType",
    icon: "house",
    label: "House",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-tiles");
    await tile.click();
    await expect(args.onClick).toHaveBeenCalled();
  },
};

/* ── Composite: all Property Type tiles in a row ── */

export const PropertyTypeRow = {
  args: {
    tileType: "propertyType",
    icon: "house",
    label: "House",
  },
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <Tiles tileType="propertyType" icon="house" label="House" onClick={fn()} />
      <Tiles tileType="propertyType" icon="apartment" label="Apartment" onClick={fn()} />
      <Tiles tileType="propertyType" icon="uniqueSpace" label="Unique space" onClick={fn()} />
      <Tiles tileType="propertyType" icon="hotel" label="Hotel" onClick={fn()} />
    </div>
  ),
} satisfies Story;

/* ── Composite: all Sleep Areas icons in a row ── */

export const SleepAreasRow = {
  args: {
    tileType: "sleepAreas",
    icon: "bed",
  },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Tiles tileType="sleepAreas" icon="bed" onClick={fn()} />
      <Tiles tileType="sleepAreas" icon="crib" onClick={fn()} />
      <Tiles tileType="sleepAreas" icon="sofa" onClick={fn()} />
      <Tiles tileType="sleepAreas" icon="bunkBed" onClick={fn()} />
      <Tiles tileType="sleepAreas" icon="doubleBed" onClick={fn()} />
    </div>
  ),
} satisfies Story;
