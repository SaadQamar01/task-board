import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { initializeAuth } from '../../store/slices/authSlice';
import LoginForm from '../../components/forms/LoginForm';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useTheme } from 'react-native-paper';
import { CustomTheme } from '../../types/theme';

const LoginScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading } = useSelector((state: RootState) => state.auth);
  const { isDarkMode } = useSelector((state: RootState) => state.theme);
  const theme = useTheme() as CustomTheme;

  useEffect(() => {
    // Initialize auth on app start
    dispatch(initializeAuth());
  }, [dispatch]);

  if (isLoading) {
    return <LoadingSpinner message="Initializing app..." />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="#6200EE"
      />
      <LoginForm />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
});

export default LoginScreen;
