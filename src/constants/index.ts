// Use dynamic base URL so physical devices can reach your dev machine.
// You can also override with EXPO_PUBLIC_API_URL env var.
import { getApiBaseUrl } from '../utils/network';
export const API_BASE_URL = getApiBaseUrl();

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME_MODE: 'theme_mode',
} as const;

export const TASK_PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const TASK_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
} as const;

export const TASK_FILTERS = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
} as const;

export const COLORS = {
  LIGHT: {
    primary: '#6366F1', // Indigo - more modern
    secondary: '#10B981', // Emerald - better contrast
    background: '#FAFAFA', // Slightly off-white
    surface: '#FFFFFF',
    surfaceVariant: '#F8F9FA',
    text: '#1F2937', // Darker gray for better readability
    textSecondary: '#6B7280',
    error: '#EF4444',
    success: '#10B981',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  DARK: {
    primary: '#818CF8', // Lighter indigo for dark mode
    secondary: '#34D399', // Lighter emerald
    background: '#0F172A', // Darker blue-gray instead of pure black
    surface: '#1E293B', // Darker blue-gray surface
    surfaceVariant: '#334155', // Slightly lighter for cards
    text: '#F8FAFC', // Off-white for better readability
    textSecondary: '#CBD5E1',
    error: '#F87171',
    success: '#34D399',
    warning: '#FBBF24',
    info: '#60A5FA',
  },
} as const;
