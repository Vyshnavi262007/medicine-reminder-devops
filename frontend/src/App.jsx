import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { useAuth } from './context/AuthContext';

// Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AddMedicinePage from './pages/AddMedicinePage';
import MedicineHistoryPage from './pages/MedicineHistoryPage';
import PrescriptionUploadPage from './pages/PrescriptionUploadPage';
import EmergencySOSPage from './pages/EmergencySOSPage';
import ChatBotPage from './pages/ChatBotPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';

// Layout wrapper for authenticated pages
function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Navbar onMenuClick={() => setSidebarOpen(true)} notifCount={3} />
      <main className="main-content">
        {children}
      </main>
      <ChatBot />
    </div>
  );
}

// Wraps a page in the app layout with route protection
function ProtectedPage({ children }) {
  return (
    <ProtectedRoute>
      <AppLayout>
        {children}
      </AppLayout>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            fontSize: '0.9rem',
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedPage><DashboardPage /></ProtectedPage>} />
        <Route path="/medicines" element={<ProtectedPage><AddMedicinePage /></ProtectedPage>} />
        <Route path="/reminders" element={<ProtectedPage><MedicineHistoryPage /></ProtectedPage>} />
        <Route path="/prescriptions" element={<ProtectedPage><PrescriptionUploadPage /></ProtectedPage>} />
        <Route path="/emergency" element={<ProtectedPage><EmergencySOSPage /></ProtectedPage>} />
        <Route path="/chatbot" element={<ProtectedPage><ChatBotPage /></ProtectedPage>} />
        <Route path="/profile" element={<ProtectedPage><ProfilePage /></ProtectedPage>} />
        <Route path="/admin" element={<ProtectedPage><AdminDashboard /></ProtectedPage>} />

        {/* 404 Fallback */}
        <Route path="*" element={
          <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ fontSize: '4rem', fontWeight: 800, background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>404</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Page not found</p>
            <a href="/" className="btn btn-primary">Go Home</a>
          </div>
        } />
      </Routes>
    </>
  );
}

export default App;
