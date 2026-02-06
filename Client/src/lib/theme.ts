"use client";

import { ActionIcon, createTheme, NavLink } from "@mantine/core";

export const theme = createTheme({
  colors: {
    brand: [
  "#f6eeff",
  "#e7d9f7",
  "#cab1ea",
  "#ad86dd",
  "#9462d2",
  "#854bcb",
  "#7d3fc9",
  "#6b31b2",
  "#5f2ba0",
  "#52238d"
],
  },
  primaryColor: "brand",
  primaryShade: { light: 5, dark: 5 },
  fontFamily: '"Poppins"',
  components: {
    Button: {
      defaultProps: {
        radius: "md",
        size: 'md'
      },
    },
    ActionIcon: {
      defaultProps: {
        radius: "md",
        size: 'md'
      },
    },
    TextInput:{
      defaultProps:{
        radius: "md",
        size: 'md'
      }
    },
    PasswordInput:{
      defaultProps:{
        radius: "md",
        size: 'md'
      }
    },
    Input: {
      defaultProps: {
        variant: 'filled'
      }
    }
  }
});
