import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1780";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A card displays stay-listing information with image, location, dates, price, and rating." } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cardType: "default",
    location: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 – 28",
    price: "$289 night",
    rating: 4.91,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Groveland, California")).toBeInTheDocument();
    await expect(canvas.getByText("4.91")).toBeInTheDocument();
  },
};

export const MapCard: Story = {
  args: {
    cardType: "map",
    location: "Groveland, California",
    price: "$289 night",
    dates: "Apr 17–22",
    rating: 4.91,
    onClose: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Groveland, California")).toBeInTheDocument();
    const closeBtn = canvas.getByLabelText("Close");
    await closeBtn.click();
    await expect(args.onClose).toHaveBeenCalled();
  },
};

export const SleepCard: Story = {
  args: {
    cardType: "sleep",
    location: "Bedroom 2",
    subtitle: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Bedroom 2")).toBeInTheDocument();
    await expect(canvas.getByText("2 single beds")).toBeInTheDocument();
  },
};

export const DiscountCard: Story = {
  args: {
    cardType: "discount",
    location: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "Oct 23 - 28",
    originalPrice: "$289",
    price: "$289 night",
    totalPrice: "$120 total",
    rating: 4.91,
    reviewCount: "(484)",
    superhost: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Private room in San Francisco")).toBeInTheDocument();
    await expect(canvas.getByText("Superhost")).toBeInTheDocument();
  },
};

export const ReservationCard: Story = {
  args: {
    cardType: "reservation",
    originalPrice: "$500",
    price: "$440",
    rating: 4.99,
    reviewCount: "337 reviews",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    onReserve: fn(),
    priceDetails: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", discount: true },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalAmount: "$2,400",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Total before taxes")).toBeInTheDocument();
    const reserveBtn = canvas.getByText("Reserve");
    await reserveBtn.click();
    await expect(args.onReserve).toHaveBeenCalled();
  },
};

export const ReservationConfirmationCard: Story = {
  args: {
    cardType: "reservationConfirmation",
    location: "Glacier Pines Cabin (New Hot Tub Installed!)",
    subtitle: "Entire cabin",
    rating: 4.66,
    reviewCount: "110 reviews",
    superhost: true,
    priceDetails: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "$2,500" },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    totalAmount: "$2,400",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
    await expect(canvas.getByText("Price details")).toBeInTheDocument();
    await expect(canvas.getByText("Superhost")).toBeInTheDocument();
  },
};

/** Every Figma variant side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
      <Card {...args} cardType="default" location="Groveland, California" subtitle="Yosemite National Park" dates="Oct 23 – 28" price="$289 night" rating={4.91} />
      <Card {...args} cardType="sleep" location="Bedroom 2" subtitle="2 single beds" />
      <Card {...args} cardType="map" location="Groveland, California" price="$289 night" dates="Apr 17–22" rating={4.91} />
      <Card {...args} cardType="discount" location="Private room in San Francisco" subtitle="Private Room & Balcony" dates="Oct 23 - 28" originalPrice="$289" price="$289 night" totalPrice="$120 total" rating={4.91} reviewCount="(484)" superhost />
      <Card {...args} cardType="reservation" originalPrice="$500" price="$440" rating={4.99} reviewCount="337 reviews" checkIn="2/6/2023" checkOut="2/11/2023" guests="1 guest" priceDetails={[{ label: "500 x 5 nights", amount: "$2,500" }, { label: "Long stay discount", amount: "-$300", discount: true }, { label: "Cleaning fee", amount: "$200" }, { label: "Service fee", amount: "$0" }]} totalAmount="$2,400" />
      <Card {...args} cardType="reservationConfirmation" location="Glacier Pines Cabin" subtitle="Entire cabin" rating={4.66} reviewCount="110 reviews" superhost priceDetails={[{ label: "500 x 5 nights", amount: "$2,500" }, { label: "Cleaning fee", amount: "$200" }]} totalAmount="$2,400" />
    </div>
  ),
};
