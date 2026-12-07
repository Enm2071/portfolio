import type { TransitionDirectionalAnimations } from "astro";

// The one page-to-page transition (ClientRouter). The root cross-fade is
// switched off in global.css (::view-transition-*(root)), so header and
// footer stay put while <main> swaps: the old page leaves fast, the new
// one settles in with a short rise. Keyframes vt-out / vt-in live in
// src/styles/global.css. Astro skips these under prefers-reduced-motion.
const out = { name: "vt-out", duration: "120ms", easing: "ease-in", fillMode: "both" };
const into = {
  name: "vt-in",
  duration: "280ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  delay: "60ms",
  fillMode: "both",
};

export const pageTransition: TransitionDirectionalAnimations = {
  forwards: { old: out, new: into },
  backwards: { old: out, new: into },
};
