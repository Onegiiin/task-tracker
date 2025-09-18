export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  status: 'ToDo' | 'In Progress' | 'Done';
}

export const mockTasks: Task[] = [
  { id: 'task-1', title: 'Setup database schema', description: 'Define tables for users and projects.', assignee: 'Andrei K.', status: 'Done' },
  { id: 'task-2', title: 'Create login component', description: 'Build the UI for the user login form.', assignee: 'Maria S.', status: 'In Progress' },
  { id: 'task-3', title: 'Develop API endpoints', description: 'Write the GET /projects endpoint.', assignee: 'Andrei K.', status: 'In Progress' },
  { id: 'task-4', title: 'Design the main dashboard', description: 'Create mockups in Figma.', assignee: 'Elena P.', status: 'ToDo' },
  { id: 'task-5', title: 'Write documentation', description: 'Document the API endpoints.', assignee: 'Maria S.', status: 'ToDo' },
];