/**
 * Simplified for single-theme (Dark) application.
 * Ignores system color scheme and mapping, uses strictly defined Colors.
 */

import { Colors } from '@/constants/theme';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors
) {
  // We prioritize the 'dark' prop if provided, otherwise fallback to our theme constant
  // This maintains some compatibility with standard Expo components
  if (props.dark) {
    return props.dark;
  }

  return Colors[colorName];
}
