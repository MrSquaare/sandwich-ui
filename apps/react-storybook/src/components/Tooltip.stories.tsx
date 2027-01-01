import {
  Tooltip,
  TooltipContent,
  TooltipPositioner,
  TooltipTrigger,
} from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "Components/Tooltip",
});

export const Default = meta.story({
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger>Tooltip</TooltipTrigger>
      <TooltipPositioner>
        <TooltipContent>Tooltip content</TooltipContent>
      </TooltipPositioner>
    </Tooltip>
  ),
});
