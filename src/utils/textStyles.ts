import { StyleSheet } from 'react-native';
import { CustomTheme } from '../types/theme';

export const createTextStyles = (theme: CustomTheme) => StyleSheet.create({
  // Headers
  h1: {
    fontSize: 32,
    fontWeight: '700',
    color: theme.colors.text,
    letterSpacing: 0.5,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.colors.text,
    letterSpacing: 0.3,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.text,
    letterSpacing: 0.2,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    letterSpacing: 0.1,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
  },
  h6: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },

  // Body text
  body1: {
    fontSize: 16,
    fontWeight: '400',
    color: theme.colors.text,
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400',
    color: theme.colors.text,
    lineHeight: 20,
  },
  body3: {
    fontSize: 13,
    fontWeight: '400',
    color: theme.colors.text,
    lineHeight: 18,
  },

  // Secondary text
  caption: {
    fontSize: 12,
    fontWeight: '400',
    color: theme.colors.textSecondary,
    lineHeight: 16,
  },
  overline: {
    fontSize: 10,
    fontWeight: '500',
    color: theme.colors.textSecondary,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  // Special text
  error: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.error,
  },
  success: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.success,
  },
  warning: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.warning,
  },
  info: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.info,
  },

  // Utility text
  muted: {
    fontSize: 14,
    fontWeight: '400',
    color: theme.colors.textSecondary,
    opacity: 0.7,
  },
  disabled: {
    fontSize: 14,
    fontWeight: '400',
    color: theme.colors.textSecondary,
    opacity: 0.5,
  },
});
