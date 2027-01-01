import { badge } from "@sandwich-ui/core/recipes";
import { Badge } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    color: {
      control: "select",
      options: badge.variantMap.color,
    },
    size: {
      control: "select",
      options: badge.variantMap.size,
    },
    type: {
      control: "select",
      options: badge.variantMap.type,
    },
  },
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "Components/Badge",
});

export const Default = meta.story({
  args: {
    children: "Badge",
    color: "primary",
    size: "md",
    type: "filled",
  },
});
