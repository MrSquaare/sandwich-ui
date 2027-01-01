import { Link } from "@sandwich-ui/react";

import preview from "../../.storybook/preview";

const meta = preview.meta({
  component: Link,
  tags: ["autodocs"],
  title: "Components/Link",
});

export const Default = meta.story({
  args: {
    children: "Visit example.com",
    href: "https://example.com",
    rel: "noopener noreferrer",
    target: "_blank",
  },
  render: (args) => <Link {...args} />,
});
