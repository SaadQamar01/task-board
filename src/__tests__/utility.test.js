// Unit tests for utility functions
describe('Utility Functions', () => {
  describe('Theme Utility Functions', () => {
    it('should get correct priority colors', () => {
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

    it('should get correct status colors', () => {
      const getStatusColor = (status) => {
        return status === 'completed' ? '#4caf50' : '#ff9800';
      };

      expect(getStatusColor('completed')).toBe('#4caf50');
      expect(getStatusColor('pending')).toBe('#ff9800');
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

    it('should format detailed dates', () => {
      const formatDetailedDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
      };

      const date = '2024-01-15T10:00:00Z';
      const formatted = formatDetailedDate(date);
      expect(formatted).toMatch(/Monday, January 15, 2024/);
    });
  });

  describe('Task Validation Utilities', () => {
    it('should validate task data correctly', () => {
      const validateTask = (task) => {
        return !!(task && task.title && task.title.trim().length > 0);
      };

      expect(validateTask({ title: 'Valid Task' })).toBe(true);
      expect(validateTask({ title: '   ' })).toBe(false);
      expect(validateTask({})).toBe(false);
      expect(validateTask(null)).toBe(false);
      expect(validateTask(undefined)).toBe(false);
    });

    it('should validate task creation data', () => {
      const validateCreateTaskData = (taskData) => {
        return !!(taskData && 
                 taskData.title && 
                 taskData.title.trim().length > 0 &&
                 taskData.priority &&
                 ['low', 'medium', 'high'].includes(taskData.priority));
      };

      expect(validateCreateTaskData({ 
        title: 'Valid Task', 
        priority: 'high' 
      })).toBe(true);
      
      expect(validateCreateTaskData({ 
        title: '', 
        priority: 'high' 
      })).toBe(false);
      
      expect(validateCreateTaskData({ 
        title: 'Valid Task', 
        priority: 'invalid' 
      })).toBe(false);
    });

    it('should validate task update data', () => {
      const validateUpdateTaskData = (taskData) => {
        if (!taskData) return false;
        if (taskData.title !== undefined && (!taskData.title || taskData.title.trim().length === 0)) {
          return false;
        }
        if (taskData.priority && !['low', 'medium', 'high'].includes(taskData.priority)) {
          return false;
        }
        return true;
      };

      expect(validateUpdateTaskData({ title: 'Updated Task' })).toBe(true);
      expect(validateUpdateTaskData({ priority: 'medium' })).toBe(true);
      expect(validateUpdateTaskData({ title: '' })).toBe(false);
      expect(validateUpdateTaskData({ priority: 'invalid' })).toBe(false);
      expect(validateUpdateTaskData(null)).toBe(false);
    });
  });

  describe('Text Formatting Utilities', () => {
    it('should format priority text', () => {
      const formatPriority = (priority) => (priority || 'medium').toUpperCase();

      expect(formatPriority('high')).toBe('HIGH');
      expect(formatPriority('medium')).toBe('MEDIUM');
      expect(formatPriority('low')).toBe('LOW');
      expect(formatPriority('')).toBe('MEDIUM');
      expect(formatPriority(null)).toBe('MEDIUM');
    });

    it('should format status text', () => {
      const formatStatus = (status) => status.toUpperCase();

      expect(formatStatus('pending')).toBe('PENDING');
      expect(formatStatus('completed')).toBe('COMPLETED');
    });

    it('should get display title with fallback', () => {
      const getDisplayTitle = (title) => title || 'Untitled Task';

      expect(getDisplayTitle('Valid Title')).toBe('Valid Title');
      expect(getDisplayTitle('')).toBe('Untitled Task');
      expect(getDisplayTitle(null)).toBe('Untitled Task');
    });

    it('should get display description with fallback', () => {
      const getDisplayDescription = (description) => description || 'No description available';

      expect(getDisplayDescription('Valid Description')).toBe('Valid Description');
      expect(getDisplayDescription('')).toBe('No description available');
      expect(getDisplayDescription(null)).toBe('No description available');
    });
  });

  describe('Search and Filter Utilities', () => {
    const mockTasks = [
      { id: 1, title: 'Complete project', description: 'Finish the project', status: 'pending' },
      { id: 2, title: 'Review code', description: 'Check the implementation', status: 'completed' },
      { id: 3, title: 'Test features', description: 'Test all features', status: 'pending' },
    ];

    it('should search tasks by title and description', () => {
      const searchTasks = (tasks, query) => {
        if (!query) return tasks;
        return tasks.filter(task =>
          task.title.toLowerCase().includes(query.toLowerCase()) ||
          (task.description && task.description.toLowerCase().includes(query.toLowerCase()))
        );
      };

      expect(searchTasks(mockTasks, 'project')).toHaveLength(1);
      expect(searchTasks(mockTasks, 'test')).toHaveLength(1);
      expect(searchTasks(mockTasks, 'code')).toHaveLength(1);
      expect(searchTasks(mockTasks, '')).toEqual(mockTasks);
      expect(searchTasks(mockTasks, 'nonexistent')).toHaveLength(0);
    });

    it('should filter tasks by status', () => {
      const filterTasksByStatus = (tasks, status) => {
        if (status === 'all') return tasks;
        return tasks.filter(task => task.status === status);
      };

      expect(filterTasksByStatus(mockTasks, 'all')).toEqual(mockTasks);
      expect(filterTasksByStatus(mockTasks, 'pending')).toHaveLength(2);
      expect(filterTasksByStatus(mockTasks, 'completed')).toHaveLength(1);
    });

    it('should combine search and filter', () => {
      const searchAndFilterTasks = (tasks, query, status) => {
        let filteredTasks = tasks;
        
        if (status !== 'all') {
          filteredTasks = filteredTasks.filter(task => task.status === status);
        }
        
        if (query) {
          filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(query.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(query.toLowerCase()))
          );
        }
        
        return filteredTasks;
      };

      expect(searchAndFilterTasks(mockTasks, 'project', 'all')).toHaveLength(1);
      expect(searchAndFilterTasks(mockTasks, '', 'pending')).toHaveLength(2);
      expect(searchAndFilterTasks(mockTasks, 'test', 'pending')).toHaveLength(1);
      expect(searchAndFilterTasks(mockTasks, 'nonexistent', 'all')).toHaveLength(0);
    });
  });

  describe('Array Manipulation Utilities', () => {
    it('should add task to array', () => {
      const addTaskToArray = (tasks, newTask) => [...tasks, newTask];

      const tasks = [];
      const newTask = { id: 1, title: 'New Task' };
      const result = addTaskToArray(tasks, newTask);
      
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(newTask);
      expect(result).not.toBe(tasks); // Immutability check
    });

    it('should update task in array', () => {
      const updateTaskInArray = (tasks, taskId, updates) =>
        tasks.map(task => task.id === taskId ? { ...task, ...updates } : task);

      const tasks = [
        { id: 1, title: 'Original Task', status: 'pending' },
        { id: 2, title: 'Another Task', status: 'pending' }
      ];
      
      const result = updateTaskInArray(tasks, 1, { title: 'Updated Task' });
      
      expect(result[0].title).toBe('Updated Task');
      expect(result[0].status).toBe('pending'); // Other properties preserved
      expect(result[1]).toEqual(tasks[1]); // Other tasks unchanged
      expect(result).not.toBe(tasks); // Immutability check
    });

    it('should delete task from array', () => {
      const deleteTaskFromArray = (tasks, taskId) =>
        tasks.filter(task => task.id !== taskId);

      const tasks = [
        { id: 1, title: 'Task 1' },
        { id: 2, title: 'Task 2' },
        { id: 3, title: 'Task 3' }
      ];
      
      const result = deleteTaskFromArray(tasks, 2);
      
      expect(result).toHaveLength(2);
      expect(result.find(task => task.id === 2)).toBeUndefined();
      expect(result).not.toBe(tasks); // Immutability check
    });

    it('should remove duplicate tasks by ID', () => {
      const removeDuplicateTasks = (tasks) => {
        return tasks.filter((task, index, self) => 
          index === self.findIndex(t => t.id === task.id)
        );
      };

      const tasksWithDuplicates = [
        { id: 1, title: 'Task 1' },
        { id: 2, title: 'Task 2' },
        { id: 1, title: 'Task 1 Duplicate' },
        { id: 3, title: 'Task 3' }
      ];
      
      const result = removeDuplicateTasks(tasksWithDuplicates);
      
      expect(result).toHaveLength(3);
      expect(result.find(task => task.id === 1).title).toBe('Task 1');
    });
  });

  describe('Status Management Utilities', () => {
    it('should toggle task status', () => {
      const toggleTaskStatus = (currentStatus) => {
        return currentStatus === 'pending' ? 'completed' : 'pending';
      };

      expect(toggleTaskStatus('pending')).toBe('completed');
      expect(toggleTaskStatus('completed')).toBe('pending');
    });

    it('should determine if task is completed', () => {
      const isTaskCompleted = (status) => status === 'completed';

      expect(isTaskCompleted('completed')).toBe(true);
      expect(isTaskCompleted('pending')).toBe(false);
    });

    it('should get status icon', () => {
      const getStatusIcon = (status) => {
        return status === 'completed' ? 'check' : 'clock-outline';
      };

      expect(getStatusIcon('completed')).toBe('check');
      expect(getStatusIcon('pending')).toBe('clock-outline');
    });

    it('should get status button text', () => {
      const getStatusButtonText = (status) => {
        return status === 'completed' ? 'Mark as Pending' : 'Mark as Completed';
      };

      expect(getStatusButtonText('completed')).toBe('Mark as Pending');
      expect(getStatusButtonText('pending')).toBe('Mark as Completed');
    });
  });

  describe('Pagination Utilities', () => {
    it('should calculate pagination info', () => {
      const calculatePagination = (currentPage, totalItems, itemsPerPage) => {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        const hasMore = currentPage < totalPages;
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
        
        return {
          currentPage,
          totalPages,
          hasMore,
          startIndex,
          endIndex,
          itemsOnPage: endIndex - startIndex
        };
      };

      const result = calculatePagination(2, 25, 10);
      
      expect(result.currentPage).toBe(2);
      expect(result.totalPages).toBe(3);
      expect(result.hasMore).toBe(true);
      expect(result.startIndex).toBe(10);
      expect(result.endIndex).toBe(20);
      expect(result.itemsOnPage).toBe(10);
    });

    it('should handle edge cases in pagination', () => {
      const calculatePagination = (currentPage, totalItems, itemsPerPage) => {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        const hasMore = currentPage < totalPages;
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
        
        return {
          currentPage,
          totalPages,
          hasMore,
          startIndex,
          endIndex,
          itemsOnPage: endIndex - startIndex
        };
      };

      // Empty data
      const emptyResult = calculatePagination(1, 0, 10);
      expect(emptyResult.totalPages).toBe(0);
      expect(emptyResult.hasMore).toBe(false);
      expect(emptyResult.itemsOnPage).toBe(0);

      // Last page with fewer items
      const lastPageResult = calculatePagination(3, 25, 10);
      expect(lastPageResult.hasMore).toBe(false);
      expect(lastPageResult.itemsOnPage).toBe(5);
    });
  });

  describe('Date and Time Utilities', () => {
    it('should handle invalid dates gracefully', () => {
      const formatDate = (dateString) => {
        try {
          if (!dateString) return 'Invalid Date';
          const date = new Date(dateString);
          if (isNaN(date.getTime())) {
            return 'Invalid Date';
          }
          return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
        } catch (error) {
          return 'Invalid Date';
        }
      };

      expect(formatDate('invalid-date')).toBe('Invalid Date');
      expect(formatDate('')).toBe('Invalid Date');
      expect(formatDate(null)).toBe('Invalid Date');
      expect(formatDate(undefined)).toBe('Invalid Date');
    });

    it('should calculate relative time', () => {
      const getRelativeTime = (dateString) => {
        const now = new Date();
        const date = new Date(dateString);
        const diffInMs = now - date;
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
        
        if (diffInDays === 0) return 'Today';
        if (diffInDays === 1) return 'Yesterday';
        if (diffInDays < 7) return `${diffInDays} days ago`;
        if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
        return `${Math.floor(diffInDays / 30)} months ago`;
      };

      const today = new Date().toISOString();
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      
      expect(getRelativeTime(today)).toBe('Today');
      expect(getRelativeTime(yesterday)).toBe('Yesterday');
    });
  });
});
