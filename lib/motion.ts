/* V3 motion design system — single source of truth for timing.
   Durations in seconds, per the global motion spec:
   button 0.12–0.18 · hover 0.18–0.25 · text 0.35–0.5 · accordion 0.28–0.38
   modal 0.3–0.42 · section 0.45–0.65 · hero 0.5–0.7 */

export const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export const DUR = {
  button: 0.15,
  hover: 0.22,
  text: 0.45,
  accordion: 0.34,
  modal: 0.36,
  section: 0.55,
  hero: 0.65,
} as const;

export const SPRING = { type: "spring", stiffness: 320, damping: 28 } as const;
