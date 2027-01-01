import { input } from "@sandwich-ui/core/recipes";
import { Input } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: input.variantMap.size,
    },
  },
  component: Input,
  tags: ["autodocs"],
  title: "Components/Input",
});

export const Default = meta.story({
  args: {
    placeholder: "Placeholder",
    size: "md",
  },
});
