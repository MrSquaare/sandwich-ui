import "./preview.css";

import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonLinks from "@storybook/addon-links";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { definePreview } from "@storybook/react-vite";

export default definePreview({
  addons: [addonDocs(), addonLinks(), addonA11y(), addonThemes()],
  decorators: [
    withThemeByClassName({
      defaultTheme: "light",
      themes: {
        dark: "dark",
        light: "light",
      },
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
