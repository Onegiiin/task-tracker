import React from 'react';
import type { Task } from '../data/mockData';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  return (
    <div className="task-card">
      <h4 className="task-card-title">{task.title}</h4>
      <p className="task-card-description">{task.description}</p>
      <div className="task-card-footer">
        <span className="task-card-assignee">{task.assignee}</span>
      </div>
    </div>
  );
};

export default TaskCard;