import React, { createContext, useContext, useState } from 'react';

interface UserData {
  xp: number;
  coins: number;
  level: string;
  streak: number;
  lessonsCompleted: number;
  targetDate: string;
  currentLessonId: number;
}

interface UserContextType {
  userData: UserData;
  updateUserData: (data: Partial<UserData>) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  incrementStreak: () => void;
}

// Demo goal: IELTS exam six months from the first visit.
const sixMonthsFromNow = () => {
  const date = new Date();
  date.setMonth(date.getMonth() + 6);
  return date.toISOString().slice(0, 10);
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userData, setUserData] = useState<UserData>({
    xp: 1250,
    coins: 57,
    level: 'A1',
    streak: 27,
    lessonsCompleted: 18,
    targetDate: sixMonthsFromNow(),
    currentLessonId: 19,
  });

  const updateUserData = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  const addXP = (amount: number) => {
    setUserData(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const addCoins = (amount: number) => {
    setUserData(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const incrementStreak = () => {
    setUserData(prev => ({ ...prev, streak: prev.streak + 1 }));
  };

  return (
    <UserContext.Provider value={{ userData, updateUserData, addXP, addCoins, incrementStreak }}>
      {children}
    </UserContext.Provider>
  );
};