import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  RefreshControl, 
  Alert 
} from 'react-native';
import { 
  FAB, 
  Searchbar, 
  SegmentedButtons, 
  Appbar, 
  Menu, 
  IconButton,
  useTheme 
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { StackScreenProps } from '@react-navigation/stack';
import { AppDispatch, RootState } from '../../store';
import { 
  fetchTasks, 
  setFilter, 
  deleteTask, 
  toggleTaskStatus 
} from '../../store/slices/tasksSlice';
import { logoutUser } from '../../store/slices/authSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import TaskItem from '../../components/common/TaskItem';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorView from '../../components/common/ErrorView';
import EmptyState from '../../components/common/EmptyState';
import InfiniteLoader from '../../components/common/InfiniteLoader';
import { Task } from '../../types';
import { RootStackParamList } from '../../types/navigation';
import { CustomTheme } from '../../types/theme';

type TasksListScreenProps = StackScreenProps<RootStackParamList, 'TasksList'>;

const TasksListScreen: React.FC<TasksListScreenProps> = React.memo(({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme() as CustomTheme;
  const { 
    tasks,
    filteredTasks, 
    filter, 
    isLoading, 
    error, 
    page, 
    hasMore 
  } = useSelector((state: RootState) => state.tasks);
  const { isDarkMode } = useSelector((state: RootState) => state.theme);

  const [searchQuery, setSearchQuery] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [lastLoadTime, setLastLoadTime] = useState(0);

  const filterButtons = useMemo(() => [
    { 
      value: 'all', 
      label: 'All',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
    { 
      value: 'pending', 
      label: 'Pending',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
    { 
      value: 'completed', 
      label: 'Completed',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
  ], [theme.colors.primary, theme.colors.text]);

  useEffect(() => {
    loadTasks();
  }, []);


  const loadTasks = useCallback(async (pageNum: number = 1) => {
    try {
      if (pageNum > 1) {
        setLoadingMore(true);
      }
      await dispatch(fetchTasks(pageNum)).unwrap();
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      if (pageNum > 1) {
        setLoadingMore(false);
      }
    }
  }, [dispatch]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await dispatch(fetchTasks(1)).unwrap();
    } catch (error) {
      console.error('Failed to refresh tasks:', error);
    } finally {
      setRefreshing(false);
    }
  }, [dispatch]);

  const filteredTasksBySearch = useMemo(() => {
    const searchFiltered = filteredTasks.filter(task =>
      (task.title?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (task.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
    );
    
    // Remove duplicates based on ID to ensure unique keys
    const uniqueTasks = searchFiltered.filter((task, index, self) => 
      index === self.findIndex(t => t.id === task.id)
    );
    
    return uniqueTasks;
  }, [filteredTasks, searchQuery]);

  const handleLoadMore = useCallback(() => {
    const now = Date.now();
    const timeSinceLastLoad = now - lastLoadTime;
    
    // Throttle: prevent multiple calls within 1 second
    if (timeSinceLastLoad < 1000) {
      return;
    }
    
    if (hasMore && !isLoading && !loadingMore) {
      setLastLoadTime(now);
      loadTasks(page + 1);
    }
  }, [hasMore, isLoading, loadingMore, page, loadTasks, lastLoadTime]);

  const handleFilterChange = useCallback((value: string) => {
    dispatch(setFilter(value as 'all' | 'pending' | 'completed'));
  }, [dispatch]);

  const handleTaskPress = useCallback((task: Task) => {
    navigation.navigate('TaskDetail', { taskId: task.id.toString() });
  }, [navigation]);

  const handleToggleStatus = useCallback(async (id: number) => {
    try {
      await dispatch(toggleTaskStatus(id)).unwrap();
    } catch (error) {
      Alert.alert('Error', 'Failed to update task status');
    }
  }, [dispatch]);

  const handleDeleteTask = useCallback((id: number) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await dispatch(deleteTask(id)).unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete task');
            }
          },
        },
      ]
    );
  }, [dispatch]);

  const handleAddTask = useCallback(() => {
    navigation.navigate('AddTask');
  }, [navigation]);

  const handleLogout = useCallback(() => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => dispatch(logoutUser()),
        },
      ]
    );
  }, [dispatch]);

  const handleToggleTheme = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  const keyExtractor = useCallback((item: Task, index: number) => 
    `task-${item.id}-${item.createdAt}-${index}`, []
  );

  const renderTask = useCallback(({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onPress={handleTaskPress}
      onToggleStatus={handleToggleStatus}
      onDelete={handleDeleteTask}
    />
  ), [handleTaskPress, handleToggleStatus, handleDeleteTask]);

  const renderEmptyState = () => {
    if (isLoading) {
      return <LoadingSpinner message="Loading tasks..." />;
    }

    if (error) {
      return (
        <ErrorView
          message={error}
          onRetry={() => loadTasks(1)}
        />
      );
    }

    if (filteredTasksBySearch?.length === 0) {
      const emptyMessage = searchQuery
        ? 'No tasks found matching your search'
        : filter === 'all'
        ? 'No tasks yet. Add your first task!'
        : `No ${filter} tasks found`;

      return (
        <EmptyState
          title={emptyMessage}
          message={searchQuery ? 'Try adjusting your search terms' : 'Tap the + button to add a new task'}
        />
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="Task Board" />
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <IconButton
              icon="dots-vertical"
              onPress={() => setMenuVisible(true)}
            />
          }
        >
          <Menu.Item
            onPress={() => {
              setMenuVisible(false);
              handleToggleTheme();
            }}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            leadingIcon={isDarkMode ? 'weather-sunny' : 'weather-night'}
          />
          <Menu.Item
            onPress={() => {
              setMenuVisible(false);
              handleLogout();
            }}
            title="Logout"
            leadingIcon="logout"
          />
        </Menu>
      </Appbar.Header>

      <View style={[styles.content, { backgroundColor: theme.colors.background }]}>
        <Searchbar
          placeholder="Search tasks..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filter}
          onValueChange={handleFilterChange}
          buttons={filterButtons}
          style={styles.filterButtons}
        />

        <FlatList
          data={filteredTasksBySearch}
          renderItem={renderTask}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={handleRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
              progressBackgroundColor={theme.colors.surface}
            />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={renderEmptyState}
          ListFooterComponent={() => (
            <InfiniteLoader
              isLoading={loadingMore}
              hasMore={hasMore}
              message="You've reached the end of the list"
            />
          )}
        />
      </View>

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color="#FFFFFF"
        onPress={handleAddTask}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  searchbar: {
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  filterButtons: {
    marginBottom: 20,
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 100, // Space for FAB
  },
  fab: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default TasksListScreen;
