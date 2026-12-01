// Daylight (@duwop/theme-daylight): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.
// Its colours are Duskwood's light look, which lives in the core (duwop.css), so this file has no CSS of its own.

import type { Theme } from "@/lib/theme";

export const theme: Theme = {
  id: "daylight",
  name: "Daylight",
  note: "Light mode.",
  dark: false,
  order: 13,
};
