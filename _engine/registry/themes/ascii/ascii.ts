// ASCII (@duwop/theme-ascii): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./ascii.css";

export const theme: Theme = {
  id: "ascii",
  name: "ASCII",
  note: "Green phosphor terminal: text boxes, [ buttons ], scanlines.",
  dark: true,
  font: "jetbrains",
  effects: ["underglow", "neon"],
  order: 11,
};
