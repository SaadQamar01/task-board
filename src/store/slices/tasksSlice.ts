import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TasksState, Task, CreateTaskData, UpdateTaskData } from '../../types';
import { apiService } from '../../services/api';
import { TASK_FILTERS } from '../../constants';

const initialState: TasksState = {
  tasks: [],
  filteredTasks: [],
  filter: 'all',
  isLoading: false,
  error: null,
  page: 1,
  hasMore: true,
};

// Helper function to filter tasks
const filterTasks = (tasks: Task[], filter: string) => {
  if (filter === 'all') return tasks;
  return tasks.filter(task => task.status === filter);
};

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (page: number = 1, { rejectWithValue }) => {
    try {
      const response = await apiService.getTasks(page, 5);
      // Ensure response has the expected structure
      const tasks = Array.isArray(response?.data) ? response.data : [];
      const hasMore = typeof response?.hasMore === 'boolean' ? response.hasMore : false;
      
      return { tasks, page, hasMore };
    } catch (error) {
      console.error('fetchTasks error:', error);
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch tasks');
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData: CreateTaskData, { rejectWithValue }) => {
    try {
      const newTask = await apiService.createTask(taskData);
      return newTask;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create task');
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, taskData }: { id: number; taskData: UpdateTaskData }, { rejectWithValue }) => {
    try {
      const updatedTask = await apiService.updateTask(id, taskData);
      return updatedTask;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update task');
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: number, { rejectWithValue }) => {
    try {
      await apiService.deleteTask(id);
      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete task');
    }
  }
);

export const toggleTaskStatus = createAsyncThunk(
  'tasks/toggleStatus',
  async (id: number, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { tasks: TasksState };
      const task = state.tasks.tasks.find(t => t.id === id);
      
      if (!task) {
        throw new Error('Task not found');
      }
      
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      const updatedTask = await apiService.updateTask(id, { status: newStatus });
      return updatedTask;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to toggle task status');
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<'all' | 'pending' | 'completed'>) => {
      state.filter = action.payload;
      state.filteredTasks = filterTasks(state.tasks, action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
    resetTasks: (state) => {
      state.tasks = [];
      state.filteredTasks = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        
        // Ensure tasks is an array
        const newTasks = Array.isArray(action.payload.tasks) ? action.payload.tasks : [];
        
        if (action.payload.page === 1) {
          state.tasks = newTasks;
        } else {
          state.tasks = [...state.tasks, ...newTasks];
        }
        state.filteredTasks = filterTasks(state.tasks, state.filter);
        state.page = action.payload.page;
        state.hasMore = action.payload.hasMore;
        state.error = null;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create task
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
        state.filteredTasks = filterTasks(state.tasks, state.filter);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Update task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
          state.filteredTasks = filterTasks(state.tasks, state.filter);
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(task => task.id !== action.payload);
        state.filteredTasks = filterTasks(state.tasks, state.filter);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      // Toggle task status
      .addCase(toggleTaskStatus.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
          state.filteredTasks = filterTasks(state.tasks, state.filter);
        }
      })
      .addCase(toggleTaskStatus.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { setFilter, clearError, resetTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
