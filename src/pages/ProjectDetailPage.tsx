import React, { useState } from 'react';
import { mockTasks, type Task } from '../data/mockData';
import { generateId } from '../utils/generateId';
import TaskCard from '../components/TaskCard';
import AddTaskForm from '../components/AddTaskForm';
import Modal from '../components/Modal'; 
import './ProjectDetailPage.css';

const ProjectDetailPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const handleAddTask = (title: string, description: string, assignee: string) => {
    const newTask: Task = {
      id: generateId(),
      title,
      description,
      assignee,
      status: 'ToDo',
    };
    setTasks([...tasks, newTask]);
    setIsModalOpen(false); 
  };

  const todoTasks = tasks.filter(task => task.status === 'ToDo');
  const inProgressTasks = tasks.filter(task => task.status === 'In Progress');
  const doneTasks = tasks.filter(task => task.status === 'Done');

  return (
    <div>
      <h1>Frontend Redesign Board</h1>

      <div className="kanban-board">
        <div className="kanban-column">
          <h2>ToDo</h2>
          {todoTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
        <div className="kanban-column">
          <h2>In Progress</h2>
          {inProgressTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
        <div className="kanban-column">
          <h2>Done</h2>
          {doneTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
      </div>

      <button className="fab" onClick={() => setIsModalOpen(true)}>+</button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <AddTaskForm onAddTask={handleAddTask} />
      </Modal>
    </div>
  );
};

export default ProjectDetailPage;