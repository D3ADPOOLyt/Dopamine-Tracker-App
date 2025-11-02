export const theme = {
  colors: {
    background: '#000000',
    cardBackground: '#1a1a1a',
    primary: '#FFFFFF',
    secondary: '#808080',
    accent: '#FFA500',
    goal: '#FFD700',
    gridLine: '#2a2a2a',
    inputBackground: '#0f0f0f',
    buttonBackground: '#1f1f1f',
    buttonPressed: '#2f2f2f',
    danger: '#ff4444',
    success: '#44ff44',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 18,
    xl: 24,
    xxl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
};

export type Theme = typeof theme;

