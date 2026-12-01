// Rose (@duwop/theme-rose): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./rose.css";

export const theme: Theme = {
  id: "rose",
  name: "Rose",
  note: "Soft pink on plum.",
  dark: true,
  order: 5,
};
