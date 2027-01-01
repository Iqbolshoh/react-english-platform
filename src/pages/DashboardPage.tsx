import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Coins, BookOpen, Target, TrendingUp } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import ProgressRing from '../components/UI/ProgressRing';
import StatsCard from '../components/UI/StatsCard';
import CountdownTimer from '../components/UI/CountdownTimer';

const DashboardPage: React.FC = () => {
  const { userData } = useUser();
  
  const levelProgress = (userData.xp % 3000) / 3000 * 100;
  const overallProgress = (userData.lessonsCompleted / 180) * 100; // Assuming 180 total lessons

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Your Learning Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your progress and stay motivated on your English journey
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total XP"
          value={userData.xp.toLocaleString()}
          icon={TrendingUp}
          color="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="English Coins"
          value={userData.coins}
          icon={Coins}
          color="warning"
        />
        <StatsCard
          title="Streak Days"
          value={userData.streak}
          icon={Flame}
          color="success"
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Lessons Done"
          value={userData.lessonsCompleted}
          icon={BookOpen}
          color="secondary"
        />
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Level Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Current Level Progress
          </h3>
          <div className="flex items-center justify-center">
            <ProgressRing progress={levelProgress} size={160}>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
                  {userData.level}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {Math.round(levelProgress)}% Complete
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  {userData.xp % 3000} / 3000 XP
                </div>
              </div>
            </ProgressRing>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {3000 - (userData.xp % 3000)} XP needed for next level
            </p>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Course Progress
          </h3>
          <div className="flex items-center justify-center">
            <ProgressRing progress={overallProgress} size={160}>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {Math.round(overallProgress)}%
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Complete
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  {userData.lessonsCompleted} / 180 lessons
                </div>
              </div>
            </ProgressRing>
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {180 - userData.lessonsCompleted} lessons remaining
            </p>
          </div>
        </div>
      </div>

      {/* Countdown Timer */}
      <CountdownTimer targetDate={userData.targetDate} />

      {/* Learning Statistics */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Learning Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {Math.round(userData.xp / userData.lessonsCompleted)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Average XP per lesson
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
              {Math.round(userData.lessonsCompleted / (userData.streak || 1) * 10) / 10}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Lessons per day average
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600 dark:text-accent-400 mb-2">
              {Math.round((userData.lessonsCompleted / 180) * 100)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Course completion
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="bg-primary-600 hover:bg-primary-700 text-white rounded-xl p-4 transition-colors duration-300 flex items-center justify-center gap-2">
          <Target className="h-5 w-5" />
          Take Weekly Test
        </button>
        <Link
          to="/vocabulary"
          className="bg-secondary-600 hover:bg-secondary-700 text-white rounded-xl p-4 transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <BookOpen className="h-5 w-5" />
          Review Vocabulary
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;