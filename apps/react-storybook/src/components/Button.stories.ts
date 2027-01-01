import { button } from "@sandwich-ui/core/recipes";
import { Button } from "@sandwich-ui/react";
import { fn } from "storybook/test";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  args: {
    onClick: fn(),
  },
  argTypes: {
    color: {
      control: "select",
      options: button.variantMap.color,
    },
    size: {
      control: "select",
      options: button.variantMap.size,
    },
    variant: {
      control: "select",
      options: button.variantMap.variant,
    },
  },
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "Components/Button",
});

export const Default = meta.story({
  args: {
    children: "Button",
    color: "primary",
    size: "md",
    variant: "filled",
  },
});
