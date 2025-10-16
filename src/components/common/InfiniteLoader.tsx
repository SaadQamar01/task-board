import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { CustomTheme } from '../../types/theme';
import Text from './Text';

interface InfiniteLoaderProps {
  isLoading: boolean;
  hasMore: boolean;
  message?: string;
}

const InfiniteLoader: React.FC<InfiniteLoaderProps> = React.memo(({ 
  isLoading, 
  hasMore, 
  message 
}) => {
  const theme = useTheme() as CustomTheme;

  if (!isLoading && !hasMore) {
    return (
      <View style={styles.container}>
        <Text variant="caption" style={[styles.endMessage, { color: theme.colors.textSecondary }]}>
          {message || 'No more tasks to load'}
        </Text>
      </View>
    );
  }

  if (!isLoading) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ActivityIndicator size="small" color={theme.colors.primary} />
      <Text variant="body2" style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
        Loading more tasks...
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 8,
    fontSize: 14,
  },
  endMessage: {
    fontSize: 12,
    fontStyle: 'italic',
  },
});

export default InfiniteLoader;
