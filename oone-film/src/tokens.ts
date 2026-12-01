/**
 * Design tokens — sampled directly from the storyboard sheets this session.
 *
 * Palette (LOCKED relationship, exact hexes sampled from panel pixels):
 *  - yellow  #D3FA05  mean of the flat chartreuse field on P33 (end card) and P22
 *  - ink     #121316  mean of the near-black ground on P24
 *  - white   #FFFFFF  cars, paper, skin, type
 *  - grays: road/sidewalk and keyboard keys, sampled from P01 / P27.
 *
 * Font: Montserrat (SIL Open Font License 1.1) — weights 600–900; latin + cyrillic
 * (incl. Ё) coverage for the end-card tagline. INFERRED typeface (storyboard names
 * none); recorded in oone-film/README.md.
 */
export const C = {
  yellow: '#D3FA05',
  ink: '#121316',
  black: '#000000',
  white: '#FFFFFF',
  road: '#202020',
  roadLine: '#8A8A8A',
  sidewalk: '#787878',
  keyboardKey: '#3A3A3A',
  keyboardKeyTop: '#454545',
  gray: '#9A9A9A',
} as const;

export const FONT_DISPLAY =
  "'Montserrat', 'Arial Black', sans-serif"; // headlines + tagline: weight 900
export const FONT_UI = "'Montserrat', 'Helvetica Neue', sans-serif"; // UI copy: weight 600

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const loadFonts = async () => {
  await Promise.all([
    import('@fontsource/montserrat/600.css'),
    import('@fontsource/montserrat/800.css'),
    import('@fontsource/montserrat/900.css'),
  ]);
};
