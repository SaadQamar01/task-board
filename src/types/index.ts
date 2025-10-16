export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  userId: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface TasksState {
  tasks: Task[];
  filteredTasks: Task[];
  filter: 'all' | 'pending' | 'completed';
  isLoading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

export interface ThemeState {
  isDarkMode: boolean;
}

export interface RootState {
  auth: AuthState;
  tasks: TasksState;
  theme: ThemeState;
  splash: SplashState;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

export interface UpdateTaskData extends Partial<CreateTaskData> {
  status?: 'pending' | 'completed';
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface SplashState {
  isVisible: boolean;
  isInitialized: boolean;
}
