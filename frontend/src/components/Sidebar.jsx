import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiHome, FiPackage, FiClock, FiAlertTriangle, FiFileText, FiUser, FiLogOut, FiShield, FiSun, FiMoon } from 'react-icons/fi';

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const navItems = [
    { to: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/medicines', icon: <FiPackage />, label: 'Medicines' },
    { to: '/reminders', icon: <FiClock />, label: 'Reminders' },
    { to: '/emergency', icon: <FiAlertTriangle />, label: 'Emergency' },
    { to: '/prescriptions', icon: <FiFileText />, label: 'Prescriptions' },
    { to: '/profile', icon: <FiUser />, label: 'Profile' },
  ];

  if (isAdmin) {
    navItems.push({ to: '/admin', icon: <FiShield />, label: 'Admin Panel' });
  }

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">💊</div>
          <h2>MediCare AI</h2>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={onClose}>
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="theme-toggle" onClick={toggleTheme} style={{ width: '100%', marginBottom: 8, justifyContent: 'center', gap: 8 }}>
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button className="nav-item" onClick={handleLogout} style={{ color: 'var(--danger)' }}>
            <span className="nav-icon"><FiLogOut /></span> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
