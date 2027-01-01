import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun, User, Bell } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';
import { navItems } from './navItems';

const Header: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const { userData } = useUser();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-3 h-16">
          <Link to="/" className="min-w-0 flex-shrink">
            <span className="block truncate text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              MyEnglish Journey
            </span>
          </Link>

          {/* Desktop navigation (the bottom tab bar is mobile-only) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-shrink-0 items-center gap-1 sm:gap-3">
            <div className="flex items-center whitespace-nowrap bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-full">
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                {userData.coins} 🪙
              </span>
            </div>

            <button aria-label="Notifications" className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              <Bell className="h-5 w-5" />
            </button>

            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button aria-label="Profile" className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
