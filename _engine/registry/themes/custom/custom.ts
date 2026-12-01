// Roll the dice (@duwop/theme-custom): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./custom.css";

export const theme: Theme = {
  id: "custom",
  name: "Roll the dice",
  note: "A random palette. Roll again for another.",
  dark: true,
  order: 12,
};
