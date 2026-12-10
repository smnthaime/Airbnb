import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ButtonsShowcase } from "./ButtonsShowcase";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1522";

const meta = {
  title: "Components/ButtonsShowcase",
  component: ButtonsShowcase,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Buttons showcase displaying all variants (Primary, Secondary, Tertiary) × states (Default, Hover, Pressed, Focus, Loading, Disabled) × sizes (Full-width, Small). Uses the shared Button component.",
      },
    },
  },
} satisfies Meta<typeof ButtonsShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    // Verify buttons are rendered
    const buttons = canvas.getAllByTestId("ds-button");
    expect(buttons.length).toBeGreaterThan(0);

    // Click the first enabled button and assert the composite callback fires
    const enabledButtons = buttons.filter(
      (btn) => !btn.hasAttribute("disabled"),
    );
    expect(enabledButtons.length).toBeGreaterThan(0);
    if (enabledButtons[0]) {
      await userEvent.click(enabledButtons[0]);
      await expect(args.onClick).toHaveBeenCalled();
    }
  },
};
