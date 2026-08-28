import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CaseNewPage from './pages/CaseNewPage';
import CaseDetailPage from './pages/CaseDetailPage';
import AnalyticsPage from './pages/AnalyticsPage';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F14] flex items-center justify-center font-mono text-xs text-[#8B949E]">
        LOADING_DOCSHIELD_AUTHENTICATION...
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const ConsoleLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0B0F14] flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Operations Console Pages (Protected / Demo Enabled) */}
          <Route
            path="/dashboard"
            element={
              <ConsoleLayout>
                <DashboardPage />
              </ConsoleLayout>
            }
          />
          <Route
            path="/cases/new"
            element={
              <ConsoleLayout>
                <CaseNewPage />
              </ConsoleLayout>
            }
          />
          <Route
            path="/cases/:id"
            element={
              <ConsoleLayout>
                <CaseDetailPage />
              </ConsoleLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <ConsoleLayout>
                <AnalyticsPage />
              </ConsoleLayout>
            }
          />

          {/* Fallback Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
