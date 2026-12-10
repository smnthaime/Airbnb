import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn, userEvent } from "@storybook/test";
import { Tooltip } from "./Tooltip";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-2968";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      story: { inline: false, iframeHeight: 400 },
      description: {
        component:
          "A tooltip displays additional, contextual information about a specific element when clicked. Supports light/dark variants, arrow positions, optional title, and close button.",
      },
    },
  },
  args: {
    label: "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.",
    children: "Hover me",
    align: "top",
    variant: "light",
  },
  argTypes: {
    align: { control: "inline-radio", options: ["top", "bottom", "left", "right"] },
    variant: { control: "inline-radio", options: ["light", "dark"] },
    title: { control: "text" },
    onClose: { action: "closed" },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Light variant ── */

export const LightTop: Story = {
  args: {
    variant: "light",
    align: "top",
    title: "Title",
    onClose: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
    await expect(canvas.getByText("Title")).toBeInTheDocument();
  },
};

export const LightBottom: Story = {
  args: {
    variant: "light",
    align: "bottom",
    title: "Title",
    onClose: fn(),
  },
};

export const LightLeft: Story = {
  args: {
    variant: "light",
    align: "left",
    title: "Title",
    onClose: fn(),
  },
};

export const LightRight: Story = {
  args: {
    variant: "light",
    align: "right",
    title: "Title",
    onClose: fn(),
  },
};

/* ── Dark variant ── */

export const DarkTop: Story = {
  args: {
    variant: "dark",
    align: "top",
    title: "Title",
    onClose: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
    await expect(canvas.getByText("Title")).toBeInTheDocument();
  },
};

export const DarkBottom: Story = {
  args: {
    variant: "dark",
    align: "bottom",
    title: "Title",
    onClose: fn(),
  },
};

export const DarkLeft: Story = {
  args: {
    variant: "dark",
    align: "left",
    title: "Title",
    onClose: fn(),
  },
};

export const DarkRight: Story = {
  args: {
    variant: "dark",
    align: "right",
    title: "Title",
    onClose: fn(),
  },
};

/* ── Without title ── */

export const LightNoTitle: Story = {
  args: {
    variant: "light",
    align: "top",
    onClose: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
  },
};

export const DarkNoTitle: Story = {
  args: {
    variant: "dark",
    align: "top",
    onClose: fn(),
  },
};

/* ── Without close button ── */

export const LightNoClose: Story = {
  args: {
    variant: "light",
    align: "top",
    title: "Title",
    onClose: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
    await expect(canvas.queryByLabelText("Close tooltip")).not.toBeInTheDocument();
  },
};

/* ── Close interaction ── */

export const CloseButton: Story = {
  args: {
    variant: "light",
    align: "top",
    title: "Title",
    onClose: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
    const closeBtn = canvas.getByLabelText("Close tooltip");
    await userEvent.click(closeBtn);
    await expect(args.onClose).toHaveBeenCalled();
  },
};

/* ── Escape key closes ── */

export const EscapeCloses: Story = {
  args: {
    variant: "light",
    align: "top",
    title: "Title",
    onClose: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const anchor = canvas.getByRole("button");
    await userEvent.click(anchor);
    await expect(canvas.getByRole("tooltip")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("tooltip")).not.toBeInTheDocument();
  },
};

/* ── Matrix: all variants side by side ── */

export const Matrix = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, padding: 80 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Light</h3>
        <Tooltip variant="light" align="top" title="Title" label="Description text here." onClose={fn()}>
          Top
        </Tooltip>
        <Tooltip variant="light" align="bottom" title="Title" label="Description text here." onClose={fn()}>
          Bottom
        </Tooltip>
        <Tooltip variant="light" align="left" title="Title" label="Description text here." onClose={fn()}>
          Left
        </Tooltip>
        <Tooltip variant="light" align="right" title="Title" label="Description text here." onClose={fn()}>
          Right
        </Tooltip>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Dark</h3>
        <Tooltip variant="dark" align="top" title="Title" label="Description text here." onClose={fn()}>
          Top
        </Tooltip>
        <Tooltip variant="dark" align="bottom" title="Title" label="Description text here." onClose={fn()}>
          Bottom
        </Tooltip>
        <Tooltip variant="dark" align="left" title="Title" label="Description text here." onClose={fn()}>
          Left
        </Tooltip>
        <Tooltip variant="dark" align="right" title="Title" label="Description text here." onClose={fn()}>
          Right
        </Tooltip>
      </div>
    </div>
  ),
} satisfies Story;
