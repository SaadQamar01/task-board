import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as SplashScreen from 'expo-splash-screen';
import { AppDispatch, RootState } from '../store';
import { hideSplash, setInitialized } from '../store/slices/splashSlice';
import { initializeTheme } from '../store/slices/themeSlice';
import { SplashScreen as CustomSplashScreen } from './common';
import AppNavigator from '../navigation/AppNavigator';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const AppWrapper: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isVisible: splashVisible } = useSelector((state: RootState) => state.splash);

  useEffect(() => {
    // Initialize app
    const initializeApp = async () => {
      try {
        // Initialize theme
        dispatch(initializeTheme());
        
        // Simulate app initialization time
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mark as initialized
        dispatch(setInitialized(true));
        
        // Hide the native splash screen
        await SplashScreen.hideAsync();
      } catch (error) {
        console.error('App initialization error:', error);
        dispatch(setInitialized(true));
        // Hide splash screen even on error
        await SplashScreen.hideAsync();
      }
    };

    initializeApp();
  }, [dispatch]);

  const handleSplashFinish = () => {
    dispatch(hideSplash());
  };

  if (splashVisible) {
    return (
      <View style={styles.container}>
        <CustomSplashScreen onAnimationFinish={handleSplashFinish} />
      </View>
    );
  }

  return <AppNavigator />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AppWrapper;
