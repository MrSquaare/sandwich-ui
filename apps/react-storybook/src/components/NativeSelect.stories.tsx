import { select } from "@sandwich-ui/core/recipes";
import { NativeSelect } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: select.variantMap.size,
    },
  },
  component: NativeSelect,
  tags: ["autodocs"],
  title: "Components/NativeSelect",
});

export const Default = meta.story({
  args: {
    defaultValue: "",
    size: "md",
  },
  render: (args) => (
    <NativeSelect {...args}>
      <option disabled value={""}>
        Placeholder
      </option>
      <option value={"1"}>Option 1</option>
      <option value={"2"}>Option 2</option>
      <option value={"3"}>Option 3</option>
    </NativeSelect>
  ),
});
