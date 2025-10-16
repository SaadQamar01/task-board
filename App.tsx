import React from 'react';
import { Provider } from 'react-redux';
import { Provider as PaperProvider } from 'react-native-paper';
import { store } from './src/store';
import AppWrapper from './src/components/AppWrapper';
import { getTheme } from './src/utils/theme';
import { useSelector } from 'react-redux';
import { RootState } from './src/store';

const AppContent: React.FC = () => {
  const { isDarkMode } = useSelector((state: RootState) => state.theme);
  const theme = getTheme(isDarkMode);

  return (
    <PaperProvider theme={theme}>
      <AppWrapper />
    </PaperProvider>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
