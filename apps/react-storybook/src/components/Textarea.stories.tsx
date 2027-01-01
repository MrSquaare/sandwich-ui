import { textarea } from "@sandwich-ui/core/recipes";
import { Textarea } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: textarea.variantMap.size,
    },
  },
  component: Textarea,
  tags: ["autodocs"],
  title: "Components/Textarea",
});

export const Default = meta.story({
  args: {
    placeholder: "Placeholder",
    size: "md",
  },
});
