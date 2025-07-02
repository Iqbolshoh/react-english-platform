import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import LessonPage from './pages/LessonPage';
import VocabularyPage from './pages/VocabularyPage';
import GamificationPage from './pages/GamificationPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/lesson/:id" element={<LessonPage />} />
              <Route path="/vocabulary" element={<VocabularyPage />} />
              <Route path="/rewards" element={<GamificationPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </Layout>
        </Router>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;