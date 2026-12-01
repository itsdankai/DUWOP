// Forest (@duwop/theme-forest): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./forest.css";

export const theme: Theme = {
  id: "forest",
  name: "Forest",
  note: "Deep green and emerald.",
  dark: true,
  order: 3,
};
