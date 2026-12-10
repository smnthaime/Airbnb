import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=234-2096";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Navigation bar that helps users move between different pages or sections." } },
  },
  args: {
    variant: "main",
    onSearch: fn(),
    onBecomeHost: fn(),
    onMenuClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["main", "compact", "expanded"] },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { variant: "main" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    const searchBtn = canvas.getByLabelText("Search");
    await searchBtn.click();
    await expect(args.onSearch).toHaveBeenCalled();
  },
};

export const Compact: Story = {
  args: { variant: "compact" },
};

export const Expanded: Story = {
  args: { variant: "expanded" },
};

/** Every Figma variant side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Navigation {...args} variant="main" />
      <Navigation {...args} variant="compact" />
      <Navigation {...args} variant="expanded" />
    </div>
  ),
};
