import type { Theme } from 'theme-ui';

export const themeUI: Theme = {
  colors: {
    primary: '#6ea8ff',
    secondary: '#34c759',
    background: '#ffffff',
    text: '#1d2347',
    cardBorder: '#e6e9f4',
    muted: '#f7f9ff',
    highlight: '#f4fff7',
  },
  space: [0, 4, 8, 12, 16, 20, 24, 32, 48, 64],
  fonts: {
    body: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    heading: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
  },
  fontSizes: [12, 13, 14, 16, 18, 24, 32],
  fontWeights: {
    body: 400,
    heading: 800,
    bold: 700,
  },
  radii: {
    small: '8px',
    medium: '12px',
    large: '16px',
    card: '14px',
  },
  shadows: {
    card: '0 12px 30px rgba(22,37,66,0.06)',
    elevator: '0 16px 28px rgba(78, 126, 216, 0.35)',
  },
  styles: {
    root: {
      fontFamily: 'body',
      fontWeight: 'body',
    },
  },
};

