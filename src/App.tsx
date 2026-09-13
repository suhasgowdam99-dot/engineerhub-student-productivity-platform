import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OnboardingPage from './pages/OnboardingPage';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import SubjectsPage from './pages/SubjectsPage';
import AttendancePage from './pages/AttendancePage';
import ToolsPage from './pages/ToolsPage';
import AIAssistant from './pages/AIAssistant';
import ProjectsPage from './pages/ProjectsPage';
import StudyPlanner from './pages/StudyPlanner';

import AssignmentsPage from './pages/AssignmentsPage';
import ExamsPage from './pages/ExamsPage';
import CodingPracticePage from './pages/CodingPracticePage';
import PlacementPrepPage from './pages/PlacementPrepPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import StudyMaterialClassifierPage from './pages/StudyMaterialClassifierPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium animate-pulse">Initializing EngineerHub...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Onboarding */}
          <Route 
            path="/onboarding" 
            element={
              <ProtectedRoute>
                <OnboardingPage />
              </ProtectedRoute>
            } 
          />

          {/* App Routes */}
          <Route 
            path="/app" 
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="classifier" element={<StudyMaterialClassifierPage />} />
            <Route path="subjects" element={<SubjectsPage />} />
            <Route path="planner" element={<StudyPlanner />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="assignments" element={<AssignmentsPage />} />
            <Route path="exams" element={<ExamsPage />} />
            <Route path="ai" element={<AIAssistant />} />
            <Route path="tools" element={<ToolsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="coding" element={<CodingPracticePage />} />
            <Route path="placement" element={<PlacementPrepPage />} />
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route path="resume" element={<ResumeBuilderPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
