import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

export const theme = extendTheme({
  config,
  fonts: {
    heading: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  },
  colors: {
    brand: {
      50: "#eff6ff",
      100: "#dbeafe",
      400: "#3b82f6",
      500: "#2563eb",
      600: "#1d4ed8",
    },
    page: {
      bg: "#f0f4f8",
    },
  },
});
