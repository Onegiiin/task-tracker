import React from 'react';
import './ProjectCard.css';

interface ProjectCardProps {
  title: string;
  taskCount: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, taskCount }) => {
  return (
    <div className="project-card">
      <h3 className="project-card-title">{title}</h3>
      <p className="project-card-tasks">{taskCount} tasks</p>
    </div>
  );
};

export default ProjectCard;