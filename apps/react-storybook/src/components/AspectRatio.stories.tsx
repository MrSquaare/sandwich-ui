import { AspectRatio } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  argTypes: {
    ratio: {
      control: "number",
    },
  },
  component: AspectRatio,
  tags: ["autodocs"],
  title: "Components/AspectRatio",
});

export const Default = meta.story({
  args: {
    ratio: 16 / 9,
  },
  render: (args) => (
    <AspectRatio {...args}>
      <img
        alt={"Placeholder"}
        src={"https://picsum.photos/1024"}
        style={{
          height: "100%",
          objectFit: "cover",
          width: "100%",
        }}
      />
    </AspectRatio>
  ),
});
