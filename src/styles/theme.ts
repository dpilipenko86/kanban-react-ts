import { colors, typography, borderRadius, spacing, sizes } from './tokens';

export const theme = {
  colors,
  typography,
  borderRadius,
  spacing,
  sizes,
} as const;

export type Theme = typeof theme;
