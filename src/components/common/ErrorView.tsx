import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import { CustomTheme } from '../../types/theme';
import Text from './Text';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
  retryText?: string;
}

const ErrorView: React.FC<ErrorViewProps> = React.memo(({ 
  message, 
  onRetry, 
  retryText = 'Retry' 
}) => {
  const theme = useTheme() as CustomTheme;

  return (
    <View style={styles.container}>
      <Text variant="error" style={styles.errorText}>
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: theme.colors.primary }]}
          onPress={onRetry}
        >
          <Text variant="body1" color={theme.colors.background} style={styles.retryText}>
            {retryText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ErrorView;
