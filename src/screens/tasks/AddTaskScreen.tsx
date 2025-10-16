import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { StackScreenProps } from '@react-navigation/stack';
import { AppDispatch, RootState } from '../../store';
import { createTask } from '../../store/slices/tasksSlice';
import TaskForm from '../../components/forms/TaskForm';
import { CreateTaskData } from '../../types';
import { RootStackParamList } from '../../types/navigation';
import { CustomTheme } from '../../types/theme';

type AddTaskScreenProps = StackScreenProps<RootStackParamList, 'AddTask'>;

const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useTheme() as CustomTheme;
  const { isLoading } = useSelector((state: RootState) => state.tasks);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (taskData: CreateTaskData) => {
    setIsSubmitting(true);
    try {
      await dispatch(createTask(taskData)).unwrap();
      navigation.goBack();
    } catch (error) {
      console.error('Failed to create task:', error);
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
        <Appbar.Content title="Add New Task" />
      </Appbar.Header>

      <TaskForm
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

export default AddTaskScreen;
