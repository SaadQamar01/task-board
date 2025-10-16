import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { CustomTheme } from '../../types/theme';
import { createTextStyles } from '../../utils/textStyles';

type TextVariant = 
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'body1' | 'body2' | 'body3'
  | 'caption' | 'overline'
  | 'error' | 'success' | 'warning' | 'info'
  | 'muted' | 'disabled';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
}

const Text: React.FC<TextProps> = React.memo(({ 
  variant = 'body1', 
  color, 
  style, 
  children, 
  ...props 
}) => {
  const theme = useTheme() as CustomTheme;
  const textStyles = createTextStyles(theme);
  
  const variantStyle = textStyles[variant];
  const customColorStyle = color ? { color } : {};

  return (
    <RNText 
      style={[variantStyle, customColorStyle, style]} 
      {...props}
    >
      {children}
    </RNText>
  );
});

export default Text;
