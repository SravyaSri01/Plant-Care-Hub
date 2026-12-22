import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DoctorPage from './pages/DoctorPage';
import WeatherPage from './pages/WeatherPage';
import LibraryPage from './pages/LibraryPage';
import AnalyticsPage from './pages/AnalyticsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Chatbot from './components/Chatbot';

function AppInner() {
  const { user } = useAuth();
  const { i18n } = useTranslation();
  const [page, setPage] = useState('dashboard');
  const [authPage, setAuthPage] = useState('login');

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('plant-hub-lang', lang);
  };

  if (!user) {
    return authPage === 'signup'
      ? <SignupPage onNavigate={setAuthPage} />
      : <LoginPage onNavigate={setAuthPage} />;
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard':  return <Dashboard />;
      case 'doctor':     return <DoctorPage />;
      case 'weather':    return <WeatherPage />;
      case 'library':    return <LibraryPage />;
      case 'analytics':  return <AnalyticsPage />;
      default:           return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen font-body">
      <Navbar page={page} setPage={setPage} changeLanguage={changeLanguage} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {renderPage()}
      </main>
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppInner />
      </NotificationProvider>
    </AuthProvider>
  );
}
