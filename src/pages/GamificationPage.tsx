import React from 'react';
import { Trophy, Crown, Coins, Star, Gift, Zap } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import ProgressRing from '../components/UI/ProgressRing';

const GamificationPage: React.FC = () => {
  const { userData } = useUser();

  const achievements = [
    { id: 1, title: 'First Steps', description: 'Complete your first lesson', icon: Star, earned: true, xp: 50 },
    { id: 2, title: 'Week Warrior', description: 'Study for 7 consecutive days', icon: Trophy, earned: true, xp: 100 },
    { id: 3, title: 'Vocabulary Master', description: 'Learn 100 new words', icon: Crown, earned: false, xp: 200 },
    { id: 4, title: 'Grammar Guru', description: 'Complete all A1 grammar lessons', icon: Zap, earned: false, xp: 150 },
  ];

  const rewards = [
    { id: 1, title: 'Bonus Video: British Accent', description: 'Unlock exclusive pronunciation guide', cost: 100, type: 'lesson' },
    { id: 2, title: 'Dark Ocean Theme', description: 'Beautiful dark theme with ocean colors', cost: 50, type: 'theme' },
    { id: 3, title: 'Avatar: Scholar', description: 'Wise scholar character for your profile', cost: 75, type: 'avatar' },
    { id: 4, title: 'Double XP Weekend', description: 'Get 2x XP for all activities this weekend', cost: 150, type: 'boost' },
  ];

  const levelInfo = {
    A1: { name: 'Beginner', xp: 3000, color: 'green' },
    A2: { name: 'Elementary', xp: 6000, color: 'blue' },
    B1: { name: 'Intermediate', xp: 9000, color: 'purple' },
    B2: { name: 'Upper-Intermediate', xp: 12000, color: 'orange' },
    C1: { name: 'Advanced', xp: 15000, color: 'red' },
    C2: { name: 'Proficient', xp: 18000, color: 'gold' },
  };

  const currentLevel = levelInfo[userData.level as keyof typeof levelInfo];
  const levelProgress = (userData.xp % 3000) / 3000 * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Rewards & Achievements
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Earn rewards, unlock achievements, and customize your learning experience
        </p>
      </div>

      {/* User Avatar & Level */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-8 text-white text-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="relative">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center text-4xl">
              🎓
            </div>
            <div className="absolute -bottom-2 -right-2 bg-accent-500 rounded-full p-2">
              <Crown className="h-6 w-6" />
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Learning Scholar</h2>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <span className="text-lg font-semibold">{userData.level} - {currentLevel.name}</span>
              <div className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1">
                <Coins className="h-4 w-4" />
                <span>{userData.coins}</span>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <ProgressRing progress={levelProgress} size={60}>
                <div className="text-xs font-bold">
                  {Math.round(levelProgress)}%
                </div>
              </ProgressRing>
              <div className="text-left">
                <div className="text-sm opacity-90">Level Progress</div>
                <div className="text-xs">{userData.xp % 3000} / 3000 XP</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-6 rounded-xl border transition-all duration-300 ${
                achievement.earned
                  ? 'bg-gradient-to-r from-success-50 to-primary-50 dark:from-success-900/20 dark:to-primary-900/20 border-success-200 dark:border-success-700'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  achievement.earned
                    ? 'bg-success-100 text-success-600 dark:bg-success-900/30 dark:text-success-400'
                    : 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500'
                }`}>
                  <achievement.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {achievement.description}
                      </p>
                    </div>
                    {achievement.earned && (
                      <div className="text-right">
                        <div className="text-sm font-medium text-success-600 dark:text-success-400">
                          +{achievement.xp} XP
                        </div>
                        <div className="text-xs text-success-500">
                          Earned!
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reward Store */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Reward Store
          </h3>
          <div className="flex items-center gap-2 bg-warning-100 dark:bg-warning-900/20 text-warning-800 dark:text-warning-200 px-4 py-2 rounded-full">
            <Coins className="h-5 w-5" />
            <span className="font-semibold">{userData.coins} coins</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rewards.map((reward) => {
            const canAfford = userData.coins >= reward.cost;
            
            return (
              <div
                key={reward.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-lg">
                    <Gift className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {reward.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {reward.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-warning-600 dark:text-warning-400">
                        <Coins className="h-4 w-4" />
                        <span className="font-semibold">{reward.cost}</span>
                      </div>
                      <button
                        disabled={!canAfford}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          canAfford
                            ? 'bg-primary-600 hover:bg-primary-700 text-white'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                        }`}
                      >
                        {canAfford ? 'Purchase' : 'Not enough coins'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Level System */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Level System
        </h3>
        <div className="space-y-4">
          {Object.entries(levelInfo).map(([level, info]) => {
            const isCompleted = userData.xp >= info.xp;
            const isCurrent = userData.level === level;
            
            return (
              <div
                key={level}
                className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                  isCurrent
                    ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700'
                    : isCompleted
                    ? 'bg-success-50 dark:bg-success-900/20'
                    : 'bg-gray-50 dark:bg-gray-700'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                  isCompleted ? 'bg-success-500' : isCurrent ? 'bg-primary-500' : 'bg-gray-400'
                }`}>
                  {level}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {info.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {info.xp.toLocaleString()} XP required
                  </div>
                </div>
                {isCurrent && (
                  <div className="text-primary-600 dark:text-primary-400 font-medium">
                    Current Level
                  </div>
                )}
                {isCompleted && !isCurrent && (
                  <div className="text-success-600 dark:text-success-400">
                    <Trophy className="h-5 w-5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GamificationPage;