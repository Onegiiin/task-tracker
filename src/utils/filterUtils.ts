
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'inProgress' | 'done';
  createdAt: string;
}

type FilterStatus = Task['status'] | 'all';

export const filterTasksByStatus = (tasks: Task[], status: FilterStatus): Task[] => {
  if (!status || status === 'all') {
    return tasks;
  }
  return tasks.filter(task => task.status === status);
};