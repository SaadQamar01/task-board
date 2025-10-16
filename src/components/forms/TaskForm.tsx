import React, { useState, useEffect, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Card, SegmentedButtons, useTheme } from 'react-native-paper';
import { Task, CreateTaskData, UpdateTaskData } from '../../types';
import { TASK_PRIORITIES } from '../../constants';
import { Text } from '../common';
import { CustomTheme } from '../../types/theme';

interface TaskFormProps<T = CreateTaskData | UpdateTaskData> {
  task?: Task;
  onSubmit: (taskData: T) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const TaskForm: React.FC<TaskFormProps<any>> = ({ 
  task, 
  onSubmit, 
  onCancel, 
  isLoading = false 
}) => {
  const theme = useTheme() as CustomTheme;
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(
    task?.priority || 'medium'
  );

  const priorityButtons = useMemo(() => [
    { 
      value: 'low', 
      label: 'Low',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
    { 
      value: 'medium', 
      label: 'Medium',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
    { 
      value: 'high', 
      label: 'High',
      checkedColor: theme.colors.primary,
      uncheckedColor: theme.colors.text,
    },
  ], [theme.colors.primary, theme.colors.text]);

  const handleSubmit = () => {
    if (!title.trim()) {
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
    };

    onSubmit(taskData);
  };

  const isFormValid = title.trim().length > 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>

          <TextInput
            label="Title *"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            style={styles.input}
            placeholder="Enter task title"
            error={!isFormValid && title.length > 0}
          />

          <TextInput
            label="Description"
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            multiline
            numberOfLines={4}
            style={styles.input}
            placeholder="Enter task description (optional)"
          />

          <View style={styles.priorityContainer}>
            <Text variant="h6" style={styles.priorityLabel}>Priority</Text>
            <SegmentedButtons
              value={priority}
              onValueChange={(value) => setPriority(value as 'low' | 'medium' | 'high')}
              buttons={priorityButtons}
              style={styles.priorityButtons}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              onPress={onCancel}
              style={[styles.button, styles.cancelButton]}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmit}
              loading={isLoading}
              disabled={!isFormValid || isLoading}
              style={[styles.button, styles.submitButton]}
            >
              {task ? 'Update Task' : 'Add Task'}
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    elevation: 4,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  priorityContainer: {
    marginBottom: 24,
  },
  priorityLabel: {
    fontSize: 16,
    marginBottom: 12,
  },
  priorityButtons: {
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: {
    flex: 1,
  },
  cancelButton: {
    marginRight: 6,
  },
  submitButton: {
    marginLeft: 6,
  },
});

export default TaskForm;
