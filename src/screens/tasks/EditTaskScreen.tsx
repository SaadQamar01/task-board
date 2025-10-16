import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { StackScreenProps } from '@react-navigation/stack';
import { AppDispatch, RootState } from '../../store';
import { updateTask } from '../../store/slices/tasksSlice';
import TaskForm from '../../components/forms/TaskForm';
import { Task, UpdateTaskData } from '../../types';
import { RootStackParamList } from '../../types/navigation';
import { CustomTheme } from '../../types/theme';

type EditTaskScreenProps = StackScreenProps<RootStackParamList, 'EditTask'>;

const EditTaskScreen: React.FC<EditTaskScreenProps> = ({ navigation, route }) => {
  const { taskId } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme() as CustomTheme;
  const { tasks, isLoading } = useSelector((state: RootState) => state.tasks);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const task = tasks.find(t => t.id.toString() === taskId);

  const handleSubmit = async (taskData: UpdateTaskData) => {
    if (!task) return;
    
    setIsSubmitting(true);
    try {
      await dispatch(updateTask({ id: task.id, taskData })).unwrap();
      navigation.goBack();
    } catch (error) {
      console.error('Failed to update task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={handleCancel} />
        <Appbar.Content title="Edit Task" />
      </Appbar.Header>

      <TaskForm
        task={task}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isSubmitting}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default EditTaskScreen;
