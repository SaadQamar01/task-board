import { MD3Theme } from 'react-native-paper';

export interface CustomColors {
  success: string;
  warning: string;
  info: string;
  textSecondary: string;
  text: string;
}

export interface CustomTheme extends MD3Theme {
  colors: MD3Theme['colors'] & CustomColors;
  isDarkMode: boolean;
}
