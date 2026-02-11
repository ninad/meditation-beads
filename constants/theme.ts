// Meditation Beads — Design Tokens

export const Colors = {
  // Background
  bgPrimary: '#1A1510',
  bgSecondary: '#241E16',
  bgCard: '#2A231A',
  bgOverlay: 'rgba(0, 0, 0, 0.6)',

  // Wood tones
  woodLight: '#D2A679',
  woodMedium: '#A0763D',
  woodDark: '#8B6914',
  woodDeep: '#6B4E1E',
  woodShadow: '#3D2B0F',

  // Guru bead (accent)
  guruBead: '#C8956C',
  guruBeadDark: '#8B5E3C',

  // Text
  textPrimary: '#E8DDD0',
  textSecondary: '#9A8C7A',
  textMuted: '#6B5F50',

  // UI accents
  accent: '#C4956A',
  accentDim: 'rgba(196, 149, 106, 0.3)',
  success: '#7CB07E',
  divider: 'rgba(255, 255, 255, 0.06)',

  // Sound icons
  soundActive: '#C4956A',
  soundInactive: '#6B5F50',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 9999,
};

export const Typography = {
  counter: {
    fontSize: 48,
    fontWeight: '200' as const,
    letterSpacing: 4,
  },
  counterTotal: {
    fontSize: 20,
    fontWeight: '300' as const,
    letterSpacing: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '400' as const,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: '300' as const,
  },
};

// Bead sizes
export const BeadConfig = {
  sizes: [27, 54, 108] as const,
  defaultSize: 27,
  beadDiameter: 110, // Increased from 64 to 110
  guruBeadDiameter: 120, // Increased from 72 to 120
  beadGap: 4,
  stringWidth: 3,
};
