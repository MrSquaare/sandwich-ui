import { radioGroup } from "@sandwich-ui/core/recipes";
import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupItemControl,
  RadioGroupItemHiddenInput,
  RadioGroupItemText,
  RadioGroupLabel,
} from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: radioGroup.variantMap.size,
    },
  },
  component: RadioGroup,
  tags: ["autodocs"],
  title: "Components/RadioGroup",
});

export const Default = meta.story({
  args: {
    size: "md",
  },
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroupLabel>Label</RadioGroupLabel>
      <RadioGroupItem value={"item-1"}>
        <RadioGroupItemControl />
        <RadioGroupItemText>Item 1</RadioGroupItemText>
        <RadioGroupItemHiddenInput />
      </RadioGroupItem>
      <RadioGroupItem value={"item-2"}>
        <RadioGroupItemControl />
        <RadioGroupItemText>Item 2</RadioGroupItemText>
        <RadioGroupItemHiddenInput />
      </RadioGroupItem>
      <RadioGroupItem value={"item-3"}>
        <RadioGroupItemControl />
        <RadioGroupItemText>Item 3</RadioGroupItemText>
        <RadioGroupItemHiddenInput />
      </RadioGroupItem>
    </RadioGroup>
  ),
});
