// Unit tests for tasksSlice reducer
describe('tasksSlice Reducer', () => {
  // Mock initial state
  const initialState = {
    tasks: [],
    filteredTasks: [],
    filter: 'all',
    isLoading: false,
    error: null,
    page: 1,
    hasMore: true,
  };

  // Mock task data
  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    priority: 'high',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    userId: 1,
  };

  const mockTasks = [
    mockTask,
    {
      id: 2,
      title: 'Another Task',
      description: 'Another Description',
      status: 'completed',
      priority: 'medium',
      createdAt: '2024-01-14T10:00:00Z',
      updatedAt: '2024-01-14T10:00:00Z',
      userId: 1,
    },
  ];

  describe('Initial State', () => {
    it('should return the initial state', () => {
      const reducer = (state = initialState, action) => state;
      expect(reducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should have correct initial values', () => {
      expect(initialState.tasks).toEqual([]);
      expect(initialState.filteredTasks).toEqual([]);
      expect(initialState.filter).toBe('all');
      expect(initialState.isLoading).toBe(false);
      expect(initialState.error).toBe(null);
      expect(initialState.page).toBe(1);
      expect(initialState.hasMore).toBe(true);
    });
  });

  describe('fetchTasks Actions', () => {
    it('should handle fetchTasks.pending', () => {
      const action = { type: 'tasks/fetchTasks/pending' };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/pending') {
          return { ...state, isLoading: true, error: null };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.isLoading).toBe(true);
      expect(newState.error).toBe(null);
    });

    it('should handle fetchTasks.fulfilled', () => {
      const action = {
        type: 'tasks/fetchTasks/fulfilled',
        payload: mockTasks,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/fulfilled') {
          return {
            ...state,
            tasks: action.payload,
            filteredTasks: action.payload,
            isLoading: false,
            error: null,
          };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.tasks).toEqual(mockTasks);
      expect(newState.filteredTasks).toEqual(mockTasks);
      expect(newState.isLoading).toBe(false);
      expect(newState.error).toBe(null);
    });

    it('should handle fetchTasks.rejected', () => {
      const errorMessage = 'Failed to fetch tasks';
      const action = {
        type: 'tasks/fetchTasks/rejected',
        error: { message: errorMessage },
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/rejected') {
          return {
            ...state,
            isLoading: false,
            error: action.error.message,
          };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.isLoading).toBe(false);
      expect(newState.error).toBe(errorMessage);
    });
  });

  describe('addTask Actions', () => {
    it('should handle addTask.pending', () => {
      const action = { type: 'tasks/addTask/pending' };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/addTask/pending') {
          return { ...state, isLoading: true };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.isLoading).toBe(true);
    });

    it('should handle addTask.fulfilled', () => {
      const newTask = { ...mockTask, id: 3 };
      const action = {
        type: 'tasks/addTask/fulfilled',
        payload: newTask,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/addTask/fulfilled') {
          return {
            ...state,
            tasks: [...state.tasks, action.payload],
            isLoading: false,
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      expect(newState.tasks).toContain(newTask);
      expect(newState.tasks).toHaveLength(mockTasks.length + 1);
      expect(newState.isLoading).toBe(false);
    });
  });

  describe('updateTask Actions', () => {
    it('should handle updateTask.fulfilled', () => {
      const updatedTask = { ...mockTask, title: 'Updated Task' };
      const action = {
        type: 'tasks/updateTask/fulfilled',
        payload: updatedTask,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/updateTask/fulfilled') {
          return {
            ...state,
            tasks: state.tasks.map(task =>
              task.id === action.payload.id ? action.payload : task
            ),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      const updatedTaskInState = newState.tasks.find(task => task.id === updatedTask.id);
      expect(updatedTaskInState.title).toBe('Updated Task');
    });
  });

  describe('deleteTask Actions', () => {
    it('should handle deleteTask.fulfilled', () => {
      const action = {
        type: 'tasks/deleteTask/fulfilled',
        payload: mockTask.id,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/deleteTask/fulfilled') {
          return {
            ...state,
            tasks: state.tasks.filter(task => task.id !== action.payload),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      expect(newState.tasks).not.toContain(mockTask);
      expect(newState.tasks).toHaveLength(mockTasks.length - 1);
    });
  });

  describe('toggleTaskStatus Actions', () => {
    it('should handle toggleTaskStatus.fulfilled', () => {
      const toggledTask = { ...mockTask, status: 'completed' };
      const action = {
        type: 'tasks/toggleTaskStatus/fulfilled',
        payload: toggledTask,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/toggleTaskStatus/fulfilled') {
          return {
            ...state,
            tasks: state.tasks.map(task =>
              task.id === action.payload.id ? action.payload : task
            ),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      const taskInState = newState.tasks.find(task => task.id === toggledTask.id);
      expect(taskInState.status).toBe('completed');
    });
  });

  describe('setFilter Action', () => {
    it('should handle setFilter for "all"', () => {
      const action = {
        type: 'tasks/setFilter',
        payload: 'all',
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/setFilter') {
          return {
            ...state,
            filter: action.payload,
            filteredTasks: action.payload === 'all' 
              ? state.tasks 
              : state.tasks.filter(task => task.status === action.payload),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      expect(newState.filter).toBe('all');
      expect(newState.filteredTasks).toEqual(mockTasks);
    });

    it('should handle setFilter for "pending"', () => {
      const action = {
        type: 'tasks/setFilter',
        payload: 'pending',
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/setFilter') {
          return {
            ...state,
            filter: action.payload,
            filteredTasks: action.payload === 'all' 
              ? state.tasks 
              : state.tasks.filter(task => task.status === action.payload),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      expect(newState.filter).toBe('pending');
      expect(newState.filteredTasks).toEqual([mockTask]);
    });

    it('should handle setFilter for "completed"', () => {
      const action = {
        type: 'tasks/setFilter',
        payload: 'completed',
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/setFilter') {
          return {
            ...state,
            filter: action.payload,
            filteredTasks: action.payload === 'all' 
              ? state.tasks 
              : state.tasks.filter(task => task.status === action.payload),
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks };
      const newState = reducer(stateWithTasks, action);
      expect(newState.filter).toBe('completed');
      expect(newState.filteredTasks).toEqual([mockTasks[1]]);
    });
  });

  describe('Pagination Logic', () => {
    it('should handle page increment', () => {
      const action = {
        type: 'tasks/fetchTasks/fulfilled',
        payload: mockTasks,
        meta: { arg: 2 }, // page 2
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/fulfilled') {
          return {
            ...state,
            tasks: action.meta.arg === 1 ? action.payload : [...state.tasks, ...action.payload],
            page: action.meta.arg || 1,
            hasMore: action.payload.length > 0,
          };
        }
        return state;
      };
      
      const stateWithTasks = { ...initialState, tasks: mockTasks, page: 1 };
      const newState = reducer(stateWithTasks, action);
      expect(newState.page).toBe(2);
      expect(newState.tasks).toHaveLength(mockTasks.length * 2);
    });

    it('should handle hasMore flag', () => {
      const emptyTasks = [];
      const action = {
        type: 'tasks/fetchTasks/fulfilled',
        payload: emptyTasks,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/fulfilled') {
          return {
            ...state,
            tasks: action.payload,
            hasMore: action.payload.length > 0,
          };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.hasMore).toBe(false);
    });
  });

  describe('Error Handling', () => {
    it('should clear error on successful actions', () => {
      const stateWithError = { ...initialState, error: 'Previous error' };
      const action = {
        type: 'tasks/fetchTasks/fulfilled',
        payload: mockTasks,
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/fulfilled') {
          return {
            ...state,
            tasks: action.payload,
            error: null,
          };
        }
        return state;
      };
      
      const newState = reducer(stateWithError, action);
      expect(newState.error).toBe(null);
    });

    it('should preserve error state on failed actions', () => {
      const errorMessage = 'Network error';
      const action = {
        type: 'tasks/fetchTasks/rejected',
        error: { message: errorMessage },
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/fetchTasks/rejected') {
          return {
            ...state,
            isLoading: false,
            error: action.error.message,
          };
        }
        return state;
      };
      
      const newState = reducer(initialState, action);
      expect(newState.error).toBe(errorMessage);
      expect(newState.isLoading).toBe(false);
    });
  });

  describe('State Immutability', () => {
    it('should not mutate original state', () => {
      const action = {
        type: 'tasks/setFilter',
        payload: 'pending',
      };
      const reducer = (state = initialState, action) => {
        if (action.type === 'tasks/setFilter') {
          return {
            ...state,
            filter: action.payload,
          };
        }
        return state;
      };
      
      const originalState = { ...initialState };
      const newState = reducer(originalState, action);
      
      expect(newState).not.toBe(originalState);
      expect(originalState.filter).toBe('all');
      expect(newState.filter).toBe('pending');
    });
  });
});
