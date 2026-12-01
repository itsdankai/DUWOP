// Mono (@duwop/theme-mono): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./mono.css";

export const theme: Theme = {
  id: "mono",
  name: "Mono",
  note: "Black and white, no colour.",
  dark: true,
  order: 7,
};
