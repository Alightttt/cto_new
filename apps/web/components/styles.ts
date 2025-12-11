// Calm UI palette and design system for the Future You chat interface

export const colors = {
  // Primary calm palette
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  
  // Secondary soothing colors
  secondary: {
    50: '#f7fee7',
    100: '#ecfccb',
    200: '#d9f99d',
    300: '#bef264',
    400: '#a3e635',
    500: '#84cc16',
    600: '#65a30d',
    700: '#4d7c0f',
    800: '#365314',
    900: '#1a2e05',
  },
  
  // Warm earth tones
  earth: {
    50: '#fef7ed',
    100: '#fef0e1',
    200: '#fcdbc3',
    300: '#f9c094',
    400: '#f59e0b',
    500: '#d97706',
    600: '#b45309',
    700: '#92400e',
    800: '#78350f',
    900: '#451a03',
  },
  
  // Sage green for tranquility
  sage: {
    50: '#f6f7f6',
    100: '#e1e5e2',
    200: '#c4ccc4',
    300: '#a1aea1',
    400: '#7d8f7e',
    500: '#5a715c',
    600: '#4a5a4b',
    700: '#3d473e',
    800: '#323833',
    900: '#282b28',
  },
  
  // Neutral grays
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  
  // UI states
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // Common colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
};

export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
};

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
  },
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};

// Component-specific styles
export const chatStyles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    backgroundColor: colors.gray[50],
  },
  
  header: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderBottom: `1px solid ${colors.gray[200]}`,
    boxShadow: shadows.sm,
  },
  
  messages: {
    flex: 1,
    overflowY: 'auto' as const,
    padding: spacing.md,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: spacing.md,
  },
  
  message: {
    maxWidth: '80%',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    boxShadow: shadows.sm,
  },
  
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary[100],
    borderBottomRightRadius: spacing.sm,
  },
  
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderBottomLeftRadius: spacing.sm,
  },
  
  inputContainer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTop: `1px solid ${colors.gray[200]}`,
  },
  
  input: {
    width: '100%',
    padding: spacing.md,
    border: `1px solid ${colors.gray[300]}`,
    borderRadius: borderRadius.lg,
    fontSize: typography.fontSize.base,
    outline: 'none',
    transition: 'border-color 0.2s ease',
    '&:focus': {
      borderColor: colors.primary[500],
      boxShadow: `0 0 0 3px ${colors.primary[100]}`,
    },
  },
  
  sendButton: {
    padding: `${spacing.sm} ${spacing.lg}`,
    backgroundColor: colors.primary[500],
    color: colors.white,
    border: 'none',
    borderRadius: borderRadius.lg,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    '&:hover': {
      backgroundColor: colors.primary[600],
    },
    '&:disabled': {
      backgroundColor: colors.gray[300],
      cursor: 'not-allowed',
    },
  },
};

export const intakeStyles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: spacing.xl,
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    boxShadow: shadows.lg,
  },
  
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: spacing.lg,
  },
  
  field: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: spacing.sm,
  },
  
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  
  input: {
    padding: spacing.md,
    border: `1px solid ${colors.gray[300]}`,
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize.base,
    transition: 'border-color 0.2s ease',
    '&:focus': {
      outline: 'none',
      borderColor: colors.primary[500],
      boxShadow: `0 0 0 3px ${colors.primary[100]}`,
    },
  },
  
  textarea: {
    padding: spacing.md,
    border: `1px solid ${colors.gray[300]}`,
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize.base,
    fontFamily: typography.fontFamily.sans.join(','),
    minHeight: '100px',
    resize: 'vertical' as const,
    transition: 'border-color 0.2s ease',
    '&:focus': {
      outline: 'none',
      borderColor: colors.primary[500],
      boxShadow: `0 0 0 3px ${colors.primary[100]}`,
    },
  },
  
  select: {
    padding: spacing.md,
    border: `1px solid ${colors.gray[300]}`,
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize.base,
    backgroundColor: colors.white,
    cursor: 'pointer',
    '&:focus': {
      outline: 'none',
      borderColor: colors.primary[500],
      boxShadow: `0 0 0 3px ${colors.primary[100]}`,
    },
  },
  
  submitButton: {
    padding: `${spacing.md} ${spacing.xl}`,
    backgroundColor: colors.sage[500],
    color: colors.white,
    border: 'none',
    borderRadius: borderRadius.lg,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    '&:hover': {
      backgroundColor: colors.sage[600],
    },
    '&:disabled': {
      backgroundColor: colors.gray[300],
      cursor: 'not-allowed',
    },
  },
};