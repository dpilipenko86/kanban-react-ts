export const colors = {
  // Текст
  text: {
    primary: '#212121',
    secondary: '#5a5a65',
    muted: '#4d4d4d',
  },

  // Фоны
  background: {
    page: '#ffffff',
    lane: '#f7f7f7',
    card: '#ffffff',
    label: '#e1e4e8',
    tagPink: '#ffdce0',
  },

  // Границы
  border: {
    board: 'rgba(0, 0, 0, 0.05)',
    card: '#dddddd',
  },

  // Тени
  shadow: {
    card: '0px 2px 6px rgba(0, 0, 0, 0.07)',
  },
} as const;

export const typography = {
  fontFamily: "'Inter', sans-serif",

  fontWeight: {
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },

  fontSize: {
    heading: '2rem',
    title: '1rem',
    body: '0.875rem',
  },

  letterSpacing: {
    tight: '-0.4px',
    normal: '-0.2px',
    wide: '0.1px',
  },
} as const;

export const borderRadius = {
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1.25rem',
  xl: '1.5rem',
  full: '50%',
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  '2xl': '2rem',
} as const;

// Размеры компонентов
export const sizes = {
  avatar: '1.125rem', // 18px
  cardWidth: '17.75rem', // 284px
} as const;
