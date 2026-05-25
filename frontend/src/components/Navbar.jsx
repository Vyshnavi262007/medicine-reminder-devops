import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiSun, FiMoon, FiBell } from 'react-icons/fi';

export default function Navbar({ onMenuClick, notifCount = 0 }) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <div className="mobile-nav">
      <button className="hamburger" onClick={onMenuClick}><FiMenu /></button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '0.9rem', fontWeight: 600, background: 'linear-gradient(135deg, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          💊 MediCare AI
        </span>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="theme-toggle" onClick={toggleTheme} style={{ padding: '6px 8px' }}>
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <div className="notif-bell" style={{ color: 'var(--text-primary)', fontSize: '1.2rem' }}>
          <FiBell />
          {notifCount > 0 && <span className="notif-badge">{notifCount}</span>}
        </div>
      </div>
    </div>
  );
}
