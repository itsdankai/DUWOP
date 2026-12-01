// 8-bit (@duwop/theme-8bit): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./8bit.css";

export const theme: Theme = {
  id: "8bit",
  name: "8-bit",
  note: "Pixel frames, arcade titles, cartridge colours.",
  dark: true,
  font: "pixelify",
  effects: ["underglow"],
  display: "Press Start 2P",
  order: 10,
};
