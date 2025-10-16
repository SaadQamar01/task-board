export type RootStackParamList = {
  Login: undefined;
  TasksList: undefined;
  AddTask: undefined;
  TaskDetail: { taskId: string };
  EditTask: { taskId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
