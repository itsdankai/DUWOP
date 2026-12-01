// Ember (@duwop/theme-ember): an add-on theme. Installed in lib/duwop/themes/, lib/theme.ts finds it by
// itself and the picker shows it; delete this file (and its CSS) to take the theme out.

import type { Theme } from "@/lib/theme";
import "./ember.css";

export const theme: Theme = {
  id: "ember",
  name: "Ember",
  note: "Warm orange glow.",
  dark: true,
  order: 2,
};
