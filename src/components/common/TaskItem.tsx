import React, { useCallback, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Chip, IconButton, useTheme } from 'react-native-paper';
import { Task } from '../../types';
import { TASK_PRIORITIES, TASK_STATUS } from '../../constants';
import { CustomTheme } from '../../types/theme';
import Text from './Text';

interface TaskItemProps {
  task: Task;
  onPress: (task: Task) => void;
  onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = React.memo(({ 
  task, 
  onPress, 
  onToggleStatus, 
  onDelete 
}) => {
  const theme = useTheme() as CustomTheme;

  const getPriorityColor = useCallback((priority: string) => {
    switch (priority) {
      case TASK_PRIORITIES.HIGH:
        return theme.colors.error;
      case TASK_PRIORITIES.MEDIUM:
        return theme.colors.warning;
      case TASK_PRIORITIES.LOW:
        return theme.colors.success;
      default:
        return theme.colors.textSecondary;
    }
  }, [theme.colors]);

  const getStatusColor = useCallback((status: string) => {
    return status === TASK_STATUS.COMPLETED ? theme.colors.success : theme.colors.warning;
  }, [theme.colors]);

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, []);

  const priorityColor = useMemo(() => getPriorityColor(task.priority || 'medium'), [task.priority, getPriorityColor]);
  const statusColor = useMemo(() => getStatusColor(task.status), [task.status, getStatusColor]);
  const formattedDate = useMemo(() => formatDate(task.createdAt), [task.createdAt, formatDate]);

  const handlePress = useCallback(() => {
    onPress(task);
  }, [onPress, task]);

  const handleToggleStatus = useCallback(() => {
    onToggleStatus(task.id);
  }, [onToggleStatus, task.id]);

  const handleDelete = useCallback(() => {
    onDelete(task.id);
  }, [onDelete, task.id]);

  return (
    <Card style={styles.card} onPress={handlePress}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text 
              variant="h6"
              style={[
                styles.title,
                task.status === TASK_STATUS.COMPLETED && styles.completedTitle
              ]}
              numberOfLines={2}
            >
              {task.title || 'Untitled Task'}
            </Text>
          </View>
          <IconButton
            icon="delete"
            size={20}
            onPress={handleDelete}
            style={styles.deleteButton}
          />
        </View>

        <Text 
          variant="body2"
          style={[
            styles.description,
            task.status === TASK_STATUS.COMPLETED && styles.completedDescription
          ]}
          numberOfLines={3}
        >
          {task.description || 'No description available'}
        </Text>

        <View style={styles.footer}>
          <View style={styles.chipsContainer}>
            <Chip
              mode="outlined"
              style={[styles.chip, { borderColor: priorityColor }]}
              textStyle={{ color: priorityColor }}
            >
              {(task.priority || 'medium').toUpperCase()}
            </Chip>
            <Chip
              mode="outlined"
              style={[styles.chip, { borderColor: statusColor }]}
              textStyle={{ color: statusColor }}
            >
              {task.status.toUpperCase()}
            </Chip>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                { backgroundColor: statusColor }
              ]}
              onPress={handleToggleStatus}
            >
              <IconButton
                icon={task.status === TASK_STATUS.COMPLETED ? 'check' : 'clock-outline'}
                size={16}
                iconColor="white"
              />
            </TouchableOpacity>
          </View>
        </View>

        <Text variant="caption" style={styles.date}>
          Created: {formattedDate}
        </Text>
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    marginHorizontal: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
    letterSpacing: 0.2,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  description: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 16,
    opacity: 0.8,
  },
  completedDescription: {
    opacity: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    flex: 1,
  },
  chip: {
    marginRight: 8,
    height: 32,
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
  },
  toggleButton: {
    borderRadius: 12,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  deleteButton: {
    margin: 0,
    borderRadius: 10,
  },
  date: {
    fontSize: 13,
    opacity: 0.7,
    fontWeight: '500',
  },
});

export default TaskItem;
