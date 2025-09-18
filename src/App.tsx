import React, { useState } from 'react';
import Header from './components/Header';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage'; 
import HomePage from './pages/HomePage'; 
import ProfilePage from './pages/ProfilePage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('projects'); 

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'projectDetail':
        return <ProjectDetailPage />;
      case 'profile':
        return <ProfilePage />;
      case 'projects':
      default:
        return <ProjectsPage onProjectSelect={() => setCurrentPage('projectDetail')} />;
    }
  };
  
  return (
    <div className="App">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
};
export default App;