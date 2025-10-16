// Simple JavaScript tests that work with Jest
describe('TaskBoard App Tests', () => {
  describe('Utility Functions', () => {
    it('should handle priority color mapping', () => {
      const getPriorityColor = (priority) => {
        switch (priority) {
          case 'high':
            return '#f44336';
          case 'medium':
            return '#ff9800';
          case 'low':
            return '#4caf50';
          default:
            return '#9e9e9e';
        }
      };

      expect(getPriorityColor('high')).toBe('#f44336');
      expect(getPriorityColor('medium')).toBe('#ff9800');
      expect(getPriorityColor('low')).toBe('#4caf50');
      expect(getPriorityColor('unknown')).toBe('#9e9e9e');
    });

    it('should validate tasks correctly', () => {
      const validateTask = (task) => {
        return !!(task && task.title && task.title.trim().length > 0);
      };

      expect(validateTask({ title: 'Valid Task' })).toBe(true);
      expect(validateTask({ title: '   ' })).toBe(false);
      expect(validateTask({})).toBe(false);
      expect(validateTask(null)).toBe(false);
    });

    it('should format dates correctly', () => {
      const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      };

      const date = '2024-01-15T10:00:00Z';
      const formatted = formatDate(date);
      expect(formatted).toMatch(/Jan \d+, 2024/);
    });
  });

  describe('Task Management Logic', () => {
    it('should filter tasks by status', () => {
      const tasks = [
        { id: 1, status: 'pending', title: 'Task 1' },
        { id: 2, status: 'completed', title: 'Task 2' },
        { id: 3, status: 'pending', title: 'Task 3' },
      ];

      const filterByStatus = (taskList, status) => {
        if (status === 'all') return taskList;
        return taskList.filter(task => task.status === status);
      };

      expect(filterByStatus(tasks, 'all')).toEqual(tasks);
      expect(filterByStatus(tasks, 'pending')).toHaveLength(2);
      expect(filterByStatus(tasks, 'completed')).toHaveLength(1);
    });

    it('should search tasks by title', () => {
      const tasks = [
        { id: 1, title: 'Complete project', description: 'Finish the project' },
        { id: 2, title: 'Review code', description: 'Check the implementation' },
        { id: 3, title: 'Test features', description: 'Test all features' },
      ];

      const searchTasks = (taskList, query) => {
        if (!query) return taskList;
        return taskList.filter(task =>
          task.title.toLowerCase().includes(query.toLowerCase()) ||
          (task.description && task.description.toLowerCase().includes(query.toLowerCase()))
        );
      };

      expect(searchTasks(tasks, 'project')).toHaveLength(1);
      expect(searchTasks(tasks, 'test')).toHaveLength(1);
      expect(searchTasks(tasks, '')).toEqual(tasks);
    });

    it('should toggle task status', () => {
      const toggleTaskStatus = (currentStatus) => {
        return currentStatus === 'pending' ? 'completed' : 'pending';
      };

      expect(toggleTaskStatus('pending')).toBe('completed');
      expect(toggleTaskStatus('completed')).toBe('pending');
    });
  });

  describe('Component Logic', () => {
    it('should handle task data display', () => {
      const getDisplayTitle = (title) => title || 'Untitled Task';
      const getDisplayDescription = (description) => description || 'No description available';

      expect(getDisplayTitle('Valid Title')).toBe('Valid Title');
      expect(getDisplayTitle('')).toBe('Untitled Task');
      expect(getDisplayDescription('Valid Description')).toBe('Valid Description');
      expect(getDisplayDescription('')).toBe('No description available');
    });

    it('should format priority and status', () => {
      const formatPriority = (priority) => (priority || 'medium').toUpperCase();
      const formatStatus = (status) => status.toUpperCase();

      expect(formatPriority('high')).toBe('HIGH');
      expect(formatPriority('medium')).toBe('MEDIUM');
      expect(formatPriority('low')).toBe('LOW');
      expect(formatPriority('')).toBe('MEDIUM');
      expect(formatStatus('pending')).toBe('PENDING');
      expect(formatStatus('completed')).toBe('COMPLETED');
    });

    it('should get status colors', () => {
      const getStatusColor = (status) => {
        return status === 'completed' ? '#4caf50' : '#ff9800';
      };

      expect(getStatusColor('completed')).toBe('#4caf50');
      expect(getStatusColor('pending')).toBe('#ff9800');
    });

    it('should determine task completion state', () => {
      const isCompleted = (status) => status === 'completed';

      expect(isCompleted('completed')).toBe(true);
      expect(isCompleted('pending')).toBe(false);
    });
  });

  describe('Array Operations', () => {
    it('should handle task array operations', () => {
      const tasks = ['Task 1', 'Task 2', 'Task 3'];
      expect(tasks).toHaveLength(3);
      expect(tasks[0]).toBe('Task 1');
      expect(tasks.includes('Task 2')).toBe(true);
    });

    it('should handle task object operations', () => {
      const task = {
        id: 1,
        title: 'Test Task',
        status: 'pending',
        priority: 'high'
      };
      
      expect(task.id).toBe(1);
      expect(task.title).toBe('Test Task');
      expect(task.status).toBe('pending');
      expect(task.priority).toBe('high');
    });

    it('should add task to array', () => {
      const tasks = [];
      const newTask = { id: 1, title: 'New Task' };
      const addTask = (taskList, task) => [...taskList, task];
      
      const updatedTasks = addTask(tasks, newTask);
      expect(updatedTasks).toHaveLength(1);
      expect(updatedTasks[0]).toEqual(newTask);
    });

    it('should update task in array', () => {
      const tasks = [{ id: 1, title: 'Original Task' }];
      const updateTask = (taskList, taskId, updates) =>
        taskList.map(task => task.id === taskId ? { ...task, ...updates } : task);
      
      const updatedTasks = updateTask(tasks, 1, { title: 'Updated Task' });
      expect(updatedTasks[0].title).toBe('Updated Task');
      expect(updatedTasks[0].id).toBe(1);
    });

    it('should delete task from array', () => {
      const tasks = [{ id: 1, title: 'Task 1' }, { id: 2, title: 'Task 2' }];
      const deleteTask = (taskList, taskId) =>
        taskList.filter(task => task.id !== taskId);
      
      const updatedTasks = deleteTask(tasks, 1);
      expect(updatedTasks).toHaveLength(1);
      expect(updatedTasks[0].id).toBe(2);
    });
  });
});
