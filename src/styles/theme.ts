export const theme = {
  colors: {
    background: '#0F1015',
    surface: '#171922',
    surfaceHover: '#212430',
    cardBg: '#1A1D27',
    border: '#2A2E3D',
    borderLight: '#3A3F52',
    
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    
    primary: '#6366F1', // Indigo Accent
    primaryHover: '#4F46E5',
    secondary: '#D4AF37', // Gold Luxury Accent
    accent: '#EC4899', // Pink / Fashion Accent
    
    sale: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
  },
  
  fonts: {
    body: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    serif: "'Playfair Display', Georgia, serif",
  },

  fontSizes: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    md: '1rem',        // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
  },

  radii: {
    sm: '6px',
    md: '12px',
    lg: '18px',
    xl: '24px',
    full: '9999px',
  },

  shadows: {
    card: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
    glow: '0 0 25px rgba(99, 102, 241, 0.25)',
    goldGlow: '0 0 25px rgba(212, 175, 55, 0.25)',
  },

  transitions: {
    fast: '0.15s ease',
    normal: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '0.5s ease',
  },

  breakpoints: {
    mobile: '640px',
    tablet: '1024px',
    desktop: '1280px',
  }
};

export type ThemeType = typeof theme;
