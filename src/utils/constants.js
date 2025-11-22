// Theme colors using CSS variables
export const THEME = {
  colors: {
    background: {
      primary: '#000000',
      secondary: '#0A0F0A',
      gradient: 'linear-gradient(135deg, #000000 0%, #0A0F0A 100%)',
    },
    accent: {
      primary: '#a7ef9e',
      secondary: '#7dd87a',
      tertiary: '#c4f5be',
      blue: '#60a5fa',
      purple: '#a78bfa',
    },
    neutral: {
      text: '#E5E7EB',
      border: '#1F3A1F',
      muted: '#6B7280',
    },
  },
  typography: {
    fontFamily: {
      heading: 'Poppins, sans-serif',
      body: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    sizes: {
      h1: '3.5rem',
      h2: '2.5rem',
      h3: '2rem',
      h4: '1.5rem',
      h5: '1.25rem',
      body: '1rem',
    },
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    xxl: '4rem',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
};

export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
};

export const EASING = {
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

