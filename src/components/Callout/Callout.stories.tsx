import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-2642";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A callout highlights or emphasizes specific information, such as a warning, message, or important feature." } },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    title: "Your reservation",
    status: "CANCELED",
    stayName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByText("Your reservation")).toBeInTheDocument();
    await expect(canvas.getByText("CANCELED")).toBeInTheDocument();
    await expect(canvas.getByText("tiny house, tiny farm")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-callout")).toHaveTextContent("Reservation code: XMPQKAPZ6D");
  },
};

export const PropertyHighlight: Story = {
  args: {
    variant: "propertyHighlight",
    message: (
      <>
        <strong>This is a rare find.</strong> Hope's place on Airbnb is usually fully booked.
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
    await expect(canvas.getByText("This is a rare find.")).toBeInTheDocument();
  },
};
