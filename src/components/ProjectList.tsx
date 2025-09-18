import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectList.css';

const mockProjects = [
  { id: 1, title: 'Frontend Redesign', taskCount: 12 },
  { id: 2, title: 'API Integration', taskCount: 8 },
  { id: 3, title: 'Mobile App Development', taskCount: 21 },
  { id: 4, title: 'Database Migration', taskCount: 5 },
  { id: 5, title: 'Q4 Marketing Campaign', taskCount: 15 },
  { id: 6, title: 'User Authentication Module', taskCount: 9 },
];

interface ProjectListProps {
  onProjectSelect: () => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ onProjectSelect }) => {
  return (
    <div className="project-list" onClick={onProjectSelect}>
      {mockProjects.map(project => (
        <ProjectCard 
          key={project.id} 
          title={project.title} 
          taskCount={project.taskCount} 
        />
      ))}
    </div>
  );
};

export default ProjectList;