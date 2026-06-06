import React from 'react';
import { IconHome, IconBook, IconChartBar, IconNotebook, IconSun, IconMoon } from '@tabler/icons-react';

export default function Navigation({ currentView, setCurrentView, theme, updateState }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: <IconHome size={24} /> },
    { id: 'lesson', label: 'Today', icon: <IconBook size={24} /> },
    { id: 'progress', label: 'Progress', icon: <IconChartBar size={24} /> },
    { id: 'journal', label: 'Journal', icon: <IconNotebook size={24} /> }
  ];

  const toggleTheme = () => {
    updateState({ theme: theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <>
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--card-bg)] border-t border-[var(--border-color)] z-50 flex justify-around p-3 pb-safe">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              currentView === item.id ? 'text-[var(--primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Desktop Sidebar Nav */}
      <nav className="hidden md:flex fixed top-0 left-0 w-64 h-screen bg-[var(--card-bg)] border-r border-[var(--border-color)] flex-col py-8 px-4 z-50">
        <div className="flex items-center gap-3 mb-10 px-4">
          <div className="w-8 h-8 rounded bg-[var(--primary)] text-[#000] flex items-center justify-center font-bold font-mono">
            &gt;_
          </div>
          <h1 className="text-xl font-bold font-mono tracking-tight">DevPath</h1>
        </div>

        <div className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                currentView === item.id 
                  ? 'bg-[#1D9E7515] text-[var(--primary)]' 
                  : 'text-[var(--text-muted)] hover:bg-[var(--border-color)] hover:text-[var(--text-main)]'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-auto px-4">
          <button 
            onClick={toggleTheme}
            className="flex items-center gap-3 py-3 w-full text-left text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
          >
            {theme === 'dark' ? <IconSun size={20} /> : <IconMoon size={20} />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </nav>
    </>
  );
}
