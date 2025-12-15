// src/components/Header.tsx
import { Link } from 'react-router-dom'; // 1. Import Link
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-card border-b border-custom shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* 2. Wrap the title in a Link component */}
        <Link 
          to="/" 
          className="hover:opacity-80 transition-opacity duration-200" // Add a subtle hover effect
        >
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Unit Converter Pro
          </h1>
        </Link>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-custom hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

export default Header;