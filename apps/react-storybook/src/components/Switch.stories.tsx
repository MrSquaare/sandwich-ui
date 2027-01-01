import { switchRecipe } from "@sandwich-ui/core/recipes";
import {
  Switch,
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchThumb,
} from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: switchRecipe.variantMap.size,
    },
  },
  component: Switch,
  tags: ["autodocs"],
  title: "Components/Switch",
});

export const Default = meta.story({
  args: {
    size: "md",
  },
  render: (args) => (
    <Switch {...args}>
      <SwitchControl>
        <SwitchThumb />
      </SwitchControl>
      <SwitchLabel>Label</SwitchLabel>
      <SwitchHiddenInput />
    </Switch>
  ),
});

export const Checked = meta.story({
  args: {
    defaultChecked: true,
    size: "md",
  },
  render: (args) => (
    <Switch {...args}>
      <SwitchControl>
        <SwitchThumb />
      </SwitchControl>
      <SwitchLabel>Label</SwitchLabel>
      <SwitchHiddenInput />
    </Switch>
  ),
});

export const Disabled = meta.story({
  args: {
    disabled: true,
    size: "md",
  },
  render: (args) => (
    <Switch {...args}>
      <SwitchControl>
        <SwitchThumb />
      </SwitchControl>
      <SwitchLabel>Label</SwitchLabel>
      <SwitchHiddenInput />
    </Switch>
  ),
});
