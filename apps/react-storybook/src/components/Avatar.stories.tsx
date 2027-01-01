import { avatar } from "@sandwich-ui/core/recipes";
import { Avatar, AvatarFallback, AvatarImage } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    size: {
      control: "select",
      options: avatar.variantMap.size,
    },
  },
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "Components/Avatar",
});

export const Default = meta.story({
  args: {
    size: "md",
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>FB</AvatarFallback>
      <AvatarImage src={"https://i.pravatar.cc/300"} />
    </Avatar>
  ),
});

export const Fallback = meta.story({
  args: {
    size: "md",
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>FB</AvatarFallback>
      <AvatarImage src={"https://404.mrsquaare.fr"} />
    </Avatar>
  ),
});
