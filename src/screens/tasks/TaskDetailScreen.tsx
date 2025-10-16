import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Appbar, 
  Card, 
  Chip, 
  Button, 
  IconButton,
  Menu,
  useTheme 
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { StackScreenProps } from '@react-navigation/stack';
import { AppDispatch, RootState } from '../../store';
import { updateTask, deleteTask, toggleTaskStatus } from '../../store/slices/tasksSlice';
import { Task, UpdateTaskData } from '../../types';
import { TASK_PRIORITIES, TASK_STATUS } from '../../constants';
import { RootStackParamList } from '../../types/navigation';
import { Text } from '../../components/common';
import { CustomTheme } from '../../types/theme';

type TaskDetailScreenProps = StackScreenProps<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC<TaskDetailScreenProps> = React.memo(({ navigation, route }) => {
  const { taskId } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme() as CustomTheme;
  const { tasks, isLoading } = useSelector((state: RootState) => state.tasks);
  const [task, setTask] = useState(() => {
    return tasks.find(t => t.id.toString() === taskId);
  });

  // Update local task when Redux store changes
  useEffect(() => {
    const updatedTask = tasks.find(t => t.id.toString() === taskId);
    if (updatedTask) {
      setTask(updatedTask);
    }
  }, [tasks, taskId]);
  const [menuVisible, setMenuVisible] = useState(false);

  const getPriorityColor = useCallback((priority: string) => {
    switch (priority) {
      case TASK_PRIORITIES.HIGH:
        return '#f44336';
      case TASK_PRIORITIES.MEDIUM:
        return '#ff9800';
      case TASK_PRIORITIES.LOW:
        return '#4caf50';
      default:
        return '#9e9e9e';
    }
  }, []);

  const getStatusColor = useCallback((status: string) => {
    return status === TASK_STATUS.COMPLETED ? '#4caf50' : '#ff9800';
  }, []);

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  const priorityColor = useMemo(() => getPriorityColor(task?.priority || 'medium'), [task?.priority, getPriorityColor]);
  const statusColor = useMemo(() => getStatusColor(task?.status || 'pending'), [task?.status, getStatusColor]);
  const formattedCreatedDate = useMemo(() => formatDate(task?.createdAt || ''), [task?.createdAt, formatDate]);
  const formattedUpdatedDate = useMemo(() => formatDate(task?.updatedAt || ''), [task?.updatedAt, formatDate]);

  const handleToggleStatus = useCallback(async () => {
    try {
      const newStatus = task?.status === 'pending' ? 'completed' : 'pending';
      const updatedTask = await dispatch(toggleTaskStatus(task?.id ?? 0)).unwrap();
      setTask(updatedTask);
    } catch (error) {
      Alert.alert('Error', 'Failed to update task status');
    }
  }, [dispatch, task?.id, task?.status]);

  const handleEdit = useCallback(() => {
    navigation.navigate('EditTask', { taskId: task?.id?.toString() ?? '' });
  }, [navigation, task?.id]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await dispatch(deleteTask(task?.id ?? 0)).unwrap();
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete task');
            }
          },
        },
      ]
    );
  }, [dispatch, navigation, task?.id]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Task Details" />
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
              handleEdit();
            }}
            title="Edit Task"
            leadingIcon="pencil"
          />
          <Menu.Item
            onPress={() => {
              setMenuVisible(false);
              handleDelete();
            }}
            title="Delete Task"
            leadingIcon="delete"
          />
        </Menu>
      </Appbar.Header>

      <ScrollView style={[styles.content, { backgroundColor: theme.colors.background }]}>
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <Text 
                variant="h3"
                style={[
                  styles.title,
                  task?.status === TASK_STATUS.COMPLETED && styles.completedTitle
                ]}
              >
                {task?.title ?? 'Untitled Task'}
              </Text>
              <View style={styles.chipsContainer}>
                <Chip
                  mode="outlined"
                  style={[styles.chip, { borderColor: priorityColor }]}
                  textStyle={{ color: priorityColor }}
                >
                  {task?.priority?.toUpperCase()}
                </Chip>
                <Chip
                  mode="outlined"
                  style={[styles.chip, { borderColor: statusColor }]}
                  textStyle={{ color: statusColor }}
                >
                  {task?.status?.toUpperCase()}
                </Chip>
              </View>
            </View>

            <Text 
              variant="body1"
              style={[
                styles.description,
                task?.status === TASK_STATUS.COMPLETED && styles.completedDescription
              ]}
            >
              {task?.description ?? 'No description available'}
            </Text>

            <View style={styles.datesContainer}>
              <Text variant="caption" style={styles.dateLabel}>Created:</Text>
              <Text variant="body3" style={styles.date}>{formattedCreatedDate}</Text>
              
              <Text variant="caption" style={styles.dateLabel}>Last Updated:</Text>
              <Text variant="body3" style={styles.date}>{formattedUpdatedDate}</Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.actionsContainer}>
          <Button
            mode="contained"
            onPress={handleToggleStatus}
            loading={isLoading}
            disabled={isLoading}
            style={[
              styles.actionButton,
              { backgroundColor: statusColor }
            ]}
            icon={task?.status === TASK_STATUS.COMPLETED ? 'clock-outline' : 'check'}
          >
            {task?.status === TASK_STATUS.COMPLETED ? 'Mark as Pending' : 'Mark as Completed'}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    elevation: 4,
    marginBottom: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 28,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    height: 32,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
    opacity: 0.8,
  },
  completedDescription: {
    opacity: 0.5,
  },
  datesContainer: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 16,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    opacity: 0.7,
  },
  date: {
    fontSize: 14,
    marginBottom: 4,
    opacity: 0.8,
  },
  actionsContainer: {
    paddingVertical: 16,
  },
  actionButton: {
    borderRadius: 8,
  },
});

export default TaskDetailScreen;
