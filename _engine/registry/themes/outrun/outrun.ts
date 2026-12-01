// Outrun (@duwop/theme-outrun): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./outrun.css";

export const theme: Theme = {
  id: "outrun",
  name: "Outrun",
  note: "80s arcade racer: sunset orange on violet.",
  dark: true,
  font: "chakra",
  effects: ["underglow", "ambient", "horizon", "motion"],
  order: 8,
};
