
import React from 'react';
import { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, isDarkMode, toggleDarkMode }) => {
  const navItems: { label: string; value: Page }[] = [
    { label: 'Quiénes Somos', value: 'about' },
    { label: 'Servicios', value: 'services' },
    { label: 'Programas', value: 'programs' },
    { label: 'Blog', value: 'blog' },
    { label: 'Contacto', value: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-primary text-white text-[10px] md:text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-4 md:space-x-6">
            <span className="flex items-center gap-1">
              <span className="material-icons-round text-sm">phone</span> (01) 706-9000
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <span className="material-icons-round text-sm">email</span> contacto@rosariolinares.edu.pe
            </span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-200">Portal del Usuario</a>
            <a href="#" className="hover:text-gray-200">Campus Virtual</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div
              className="flex-shrink-0 flex items-center gap-3 cursor-pointer"
              onClick={() => onNavigate('home')}
            >
              <img src="/recursos/rosario_linares.jpg" alt="Rosario Linares Logo" className="w-10 h-10 rounded-lg object-cover shadow-lg" />
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg md:text-xl text-slate-800 dark:text-white leading-tight">Rosario Linares</span>
                <span className="text-[9px] md:text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">Instituto de Neuropsicología</span>
              </div>
            </div>

            <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => onNavigate(item.value)}
                  className={`text-sm font-semibold transition-colors ${currentPage === item.value
                      ? 'text-primary'
                      : 'text-slate-600 dark:text-slate-300 hover:text-primary'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="hidden sm:flex bg-secondary hover:bg-orange-600 text-white px-4 lg:px-6 py-2 rounded-full font-bold text-xs lg:text-sm shadow-md transition-all transform hover:-translate-y-0.5 items-center gap-2"
              >
                <span className="material-icons-round text-sm">calendar_today</span>
                Agendar Cita
              </button>

              <button
                className="p-2 rounded-full text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                onClick={toggleDarkMode}
              >
                <span className="material-icons-round">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
              </button>

              <button className="md:hidden text-slate-500 dark:text-slate-300">
                <span className="material-icons-round text-3xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
