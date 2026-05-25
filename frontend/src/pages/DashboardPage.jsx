import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiPackage, FiClock, FiCheckCircle, FiAlertTriangle, FiPlus, FiTrendingUp, FiActivity } from 'react-icons/fi';
import ReminderCard from '../components/ReminderCard';
import toast from 'react-hot-toast';

// Mock data for demonstration
const mockStats = [
  { icon: <FiPackage />, label: 'Total Medicines', value: '12', color: 'blue' },
  { icon: <FiClock />, label: 'Pending Today', value: '5', color: 'orange' },
  { icon: <FiCheckCircle />, label: 'Taken Today', value: '7', color: 'green' },
  { icon: <FiAlertTriangle />, label: 'Missed', value: '1', color: 'red' },
];

const mockReminders = [
  { id: 1, medicine_name: 'Metformin 500mg', time: '08:00 AM', dosage: '1 tablet', status: 'completed' },
  { id: 2, medicine_name: 'Amlodipine 5mg', time: '08:00 AM', dosage: '1 tablet', status: 'completed' },
  { id: 3, medicine_name: 'Vitamin D3', time: '01:00 PM', dosage: '1 capsule', status: 'pending' },
  { id: 4, medicine_name: 'Atorvastatin 10mg', time: '09:00 PM', dosage: '1 tablet', status: 'pending' },
  { id: 5, medicine_name: 'Omega-3 Fish Oil', time: '09:00 PM', dosage: '2 capsules', status: 'pending' },
];

const mockSchedule = [
  { time: 'Morning (8:00 AM)', meds: ['Metformin 500mg', 'Amlodipine 5mg'], done: true },
  { time: 'Afternoon (1:00 PM)', meds: ['Vitamin D3'], done: false },
  { time: 'Night (9:00 PM)', meds: ['Atorvastatin 10mg', 'Omega-3'], done: false },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [reminders, setReminders] = useState(mockReminders);

  const handleTake = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, status: 'completed' } : r));
    toast.success('Medicine marked as taken! ✅');
  };

  const handleSkip = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, status: 'missed' } : r));
    toast('Reminder skipped', { icon: '⏭️' });
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const adherenceRate = Math.round((reminders.filter(r => r.status === 'completed').length / reminders.length) * 100);

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>{greeting()}, {user?.full_name || user?.name || 'User'} 👋</h1>
          <p>Here's your health overview for today</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/medicines" className="btn btn-primary"><FiPlus /> Add Medicine</Link>
          <Link to="/emergency" className="btn btn-danger"><FiAlertTriangle /> SOS</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {mockStats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div className="stat-info">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Today's Reminders */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiClock style={{ color: 'var(--primary)' }} /> Today's Reminders
            </h3>
            <Link to="/reminders" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 500 }}>View All</Link>
          </div>
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 400, overflowY: 'auto' }}>
            {reminders.map(r => (
              <ReminderCard key={r.id} reminder={r} onTake={handleTake} onSkip={handleSkip} />
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Adherence */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiTrendingUp style={{ color: 'var(--success)' }} /> Adherence Rate
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ position: 'relative', width: 90, height: 90 }}>
                <svg viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)', width: 90, height: 90 }}>
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke="var(--border)" strokeWidth="2.5" />
                  <circle cx="18" cy="18" r="15.9155" fill="none" stroke={adherenceRate >= 80 ? '#10b981' : adherenceRate >= 50 ? '#f59e0b' : '#ef4444'} strokeWidth="2.5" strokeDasharray={`${adherenceRate} ${100 - adherenceRate}`} strokeLinecap="round" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.1rem' }}>
                  {adherenceRate}%
                </div>
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '1rem' }}>{adherenceRate >= 80 ? 'Excellent!' : adherenceRate >= 50 ? 'Good' : 'Needs Improvement'}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>
                  {reminders.filter(r => r.status === 'completed').length} of {reminders.length} taken today
                </p>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiActivity style={{ color: 'var(--accent)' }} /> Daily Schedule
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {mockSchedule.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', marginTop: 6, background: s.done ? 'var(--success)' : 'var(--border)', flexShrink: 0 }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', textDecoration: s.done ? 'line-through' : 'none', opacity: s.done ? 0.6 : 1 }}>{s.time}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{s.meds.join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 14 }}>Quick Actions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Link to="/medicines" className="btn btn-outline" style={{ justifyContent: 'center' }}><FiPlus /> Add Med</Link>
              <Link to="/prescriptions" className="btn btn-outline" style={{ justifyContent: 'center' }}>📋 Upload Rx</Link>
              <Link to="/chatbot" className="btn btn-outline" style={{ justifyContent: 'center' }}>🤖 AI Chat</Link>
              <Link to="/emergency" className="btn btn-outline" style={{ justifyContent: 'center', color: 'var(--danger)' }}>🆘 SOS</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
