import type { Meta, StoryObj } from "@storybook/react";
import { Typography } from "./Typography";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=245-3517";

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog";

const meta = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Typography showcase displaying all 16 text styles from the Airbnb UI Kit. Uses --font-type-* tokens generated from Figma.",
      },
    },
  },
  args: {
    variant: "body-copy-16pt-regular",
    children: SAMPLE_TEXT,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "header-22pt-regular",
        "header-22pt-semibold",
        "body-copy-18pt-regular",
        "body-copy-18pt-medium",
        "body-copy-18pt-semibold",
        "body-copy-16pt-regular",
        "body-copy-16pt-semibold",
        "body-copy-16pt-regular-underlined",
        "body-copy-14pt-regular",
        "body-copy-14pt-semibold",
        "body-copy-13pt-regular",
        "body-copy-13pt-semibold",
        "body-copy-12pt-regular",
        "body-copy-12pt-semibold",
        "body-copy-12pt-semibold-underlined",
        "mirco-text-10pt-semibold",
      ],
    },
    as: { control: "select", options: ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6"] },
    children: { control: "text" },
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BodyCopy16ptRegular: Story = {
  args: { variant: "body-copy-16pt-regular" },
};

export const BodyCopy16ptSemibold: Story = {
  args: { variant: "body-copy-16pt-semibold" },
};

export const BodyCopy16ptRegularUnderlined: Story = {
  args: { variant: "body-copy-16pt-regular-underlined" },
};

export const Header22ptSemibold: Story = {
  args: { variant: "header-22pt-semibold", as: "h2" },
};

/** All 16 Figma typography styles side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 600 }}>
      {[
        { variant: "header-22pt-regular" as const, label: "Header/22pt Regular", as: "h2" as const },
        { variant: "header-22pt-semibold" as const, label: "Header/22pt Semibold", as: "h2" as const },
        { variant: "body-copy-18pt-regular" as const, label: "Body Copy/18pt Regular", as: "p" as const },
        { variant: "body-copy-18pt-medium" as const, label: "Body Copy/18pt Medium", as: "p" as const },
        { variant: "body-copy-18pt-semibold" as const, label: "Body Copy/18pt Semibold", as: "p" as const },
        { variant: "body-copy-16pt-regular" as const, label: "Body Copy/16pt Regular", as: "p" as const },
        { variant: "body-copy-16pt-semibold" as const, label: "Body Copy/16pt Semibold", as: "p" as const },
        { variant: "body-copy-16pt-regular-underlined" as const, label: "Body Copy/16pt Regular Underlined", as: "p" as const },
        { variant: "body-copy-14pt-regular" as const, label: "Body Copy/14pt Regular", as: "p" as const },
        { variant: "body-copy-14pt-semibold" as const, label: "Body Copy/14pt Semibold", as: "p" as const },
        { variant: "body-copy-13pt-regular" as const, label: "Body Copy/13pt Regular", as: "p" as const },
        { variant: "body-copy-13pt-semibold" as const, label: "Body Copy/13pt Semibold", as: "p" as const },
        { variant: "body-copy-12pt-regular" as const, label: "Body Copy/12pt Regular", as: "span" as const },
        { variant: "body-copy-12pt-semibold" as const, label: "Body Copy/12pt Semibold", as: "span" as const },
        { variant: "body-copy-12pt-semibold-underlined" as const, label: "Body Copy/12pt Semibold Underlined", as: "span" as const },
        { variant: "mirco-text-10pt-semibold" as const, label: "Micro Text/10pt Semibold", as: "span" as const },
      ].map(({ variant, label, as }) => (
        <div key={variant} style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span style={{ width: 260, color: "#717171", fontSize: 12, fontFamily: "monospace" }}>
            {label}
          </span>
          <Typography variant={variant} as={as}>
            {SAMPLE_TEXT}
          </Typography>
        </div>
      ))}
    </div>
  ),
};
