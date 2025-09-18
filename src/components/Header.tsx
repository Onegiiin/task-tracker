import React from 'react';
import './Header.css';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  return (
    <header className="app-header">
      <nav className="main-nav">
        <a 
          href="#" 
          className={currentPage === 'home' ? 'active' : ''}
          onClick={() => onNavigate('home')}
        >
          Главная
        </a>
        <a 
          href="#" 
          className={currentPage === 'projects' ? 'active' : ''}
          onClick={() => onNavigate('projects')}
        >
          Проекты
        </a>
        <a 
          href="#" 
          className={currentPage === 'profile' ? 'active' : ''}
          onClick={() => onNavigate('profile')}
        >
          Профиль
        </a>
      </nav>
    </header>
  );
};

export default Header;