// Cyberpunk (@duwop/theme-cyberpunk): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./cyberpunk.css";

export const theme: Theme = {
  id: "cyberpunk",
  name: "Cyberpunk",
  note: "Hazard yellow and cyan, hard edges.",
  dark: true,
  font: "chakra",
  effects: ["underglow", "neon"],
  display: "Orbitron",
  order: 9,
};
