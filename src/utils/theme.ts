import { COLORS } from '../constants';
import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { CustomTheme } from '../types/theme';

export const getTheme = (isDarkMode: boolean): CustomTheme => {
  const baseColors = isDarkMode ? COLORS.DARK : COLORS.LIGHT;
  const baseTheme = isDarkMode ? MD3DarkTheme : MD3LightTheme;
  
  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: baseColors.primary,
      secondary: baseColors.secondary,
      background: baseColors.background,
      surface: baseColors.surface,
      text: baseColors.text,
      onSurface: baseColors.text,
      backdrop: 'rgba(0, 0, 0, 0.5)',
      onBackground: baseColors.text,
      // Custom colors
      success: baseColors.success,
      warning: baseColors.warning,
      info: baseColors.info,
      textSecondary: baseColors.textSecondary,
    },
    roundness: 6, // Moderate rounded corners
    isDarkMode,
  };
};

export type Theme = CustomTheme;
