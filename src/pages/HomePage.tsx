import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Target, Zap, BookOpen, Trophy } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import ProgressRing from '../components/UI/ProgressRing';
import StatsCard from '../components/UI/StatsCard';

const HomePage: React.FC = () => {
  const { userData } = useUser();
  
  const levelProgress = (userData.xp % 3000) / 3000 * 100;
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const nextLevel = levels[levels.indexOf(userData.level) + 1];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Welcome back! 👋
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Ready to continue your English journey today?
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard
          title="XP Points"
          value={userData.xp}
          icon={Zap}
          color="primary"
        />
        <StatsCard
          title="Streak Days"
          value={`${userData.streak} 🔥`}
          icon={Target}
          color="success"
        />
        <StatsCard
          title="Level"
          value={userData.level}
          icon={Trophy}
          color="accent"
        />
        <StatsCard
          title="Lessons"
          value={userData.lessonsCompleted}
          icon={BookOpen}
          color="secondary"
        />
      </div>

      {/* Progress Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <ProgressRing progress={levelProgress} size={120}>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {userData.level}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {Math.round(levelProgress)}%
                </div>
              </div>
            </ProgressRing>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Level Progress
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              You're {Math.round(levelProgress)}% through level {userData.level}.{' '}
              {nextLevel ? `Keep going to reach ${nextLevel}!` : 'You are at the top level!'}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span>{userData.xp % 3000} / 3000 XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4">
        <Link
          to={`/lesson/${userData.currentLessonId}`}
          className="block w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white rounded-xl p-6 text-center transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <div className="flex items-center justify-center gap-3">
            <Play className="h-6 w-6" />
            <span className="text-lg font-semibold">Start Today's Lesson</span>
          </div>
          <p className="mt-2 text-sm opacity-90">
            Lesson {userData.currentLessonId}: Family & Relationships
          </p>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/dashboard"
            className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 rounded-xl p-4 text-center transition-all duration-300 hover:shadow-md"
          >
            <div className="text-gray-900 dark:text-white font-medium">
              View Dashboard
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Track your progress
            </div>
          </Link>

          <Link
            to="/vocabulary"
            className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-secondary-300 dark:hover:border-secondary-600 rounded-xl p-4 text-center transition-all duration-300 hover:shadow-md"
          >
            <div className="text-gray-900 dark:text-white font-medium">
              Review Vocabulary
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Practice your words
            </div>
          </Link>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="bg-gradient-to-r from-accent-50 to-warning-50 dark:from-accent-900/20 dark:to-warning-900/20 rounded-xl p-6 text-center border border-accent-200 dark:border-accent-700">
        <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          "Success is the sum of small efforts repeated day in and day out."
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          — Robert Collier
        </p>
      </div>
    </div>
  );
};

export default HomePage;