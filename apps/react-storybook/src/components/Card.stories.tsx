import {
  Card,
  CardDescription,
  CardSection,
  CardSeparator,
  CardTitle,
} from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "Components/Card",
});

export const Default = meta.story({
  decorators: [
    (Story) => (
      <div style={{ minWidth: "400px" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Card {...args}>
      <CardSection>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description</CardDescription>
      </CardSection>
      <CardSection>Body</CardSection>
      <CardSection>Footer</CardSection>
    </Card>
  ),
});

export const WithSeparator = meta.story({
  decorators: [
    (Story) => (
      <div style={{ minWidth: "400px" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Card {...args}>
      <CardSection>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description</CardDescription>
      </CardSection>
      <CardSeparator />
      <CardSection>Body</CardSection>
      <CardSeparator />
      <CardSection>Footer</CardSection>
    </Card>
  ),
});
