// Arctic (@duwop/theme-arctic): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./arctic.css";

export const theme: Theme = {
  id: "arctic",
  name: "Arctic",
  note: "Ice blue on slate.",
  dark: true,
  order: 6,
};
