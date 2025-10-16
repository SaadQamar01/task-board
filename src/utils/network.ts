import Constants from 'expo-constants';

export const getApiBaseUrl = (): string => {
  const envUrl = process.env.EXPO_PUBLIC_API_URL || process.env.API_BASE_URL;
  if (envUrl) return envUrl;

  // Try to infer host from Expo dev server
  // Works in Expo Go on physical devices when on same LAN
  const hostUri = (Constants as any)?.expoConfig?.hostUri || (Constants as any)?.manifest?.debuggerHost;
  if (hostUri && typeof hostUri === 'string') {
    const host = hostUri.split(':')[0];
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      return `http://${host}:3000`;
    }
  }

  // Fallbacks: web/simulator
  return 'http://localhost:3000';
};


