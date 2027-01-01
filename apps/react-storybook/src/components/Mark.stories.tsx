import { Mark } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  component: Mark,
  tags: ["autodocs"],
  title: "Components/Mark",
});

export const Default = meta.story({
  args: {
    children: "highlighted text",
  },
  render: (args) => (
    <p>
      This is an example of <Mark {...args} /> inside a sentence.
    </p>
  ),
});
