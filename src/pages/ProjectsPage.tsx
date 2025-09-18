import React from 'react';
import ProjectList from '../components/ProjectList';

const ProjectsPage: React.FC<{ onProjectSelect: () => void }> = ({ onProjectSelect }) => {
  return (
    <div>
      <h1>Проекты</h1>
      <ProjectList onProjectSelect={onProjectSelect} />
    </div>
  );
};
export default ProjectsPage;