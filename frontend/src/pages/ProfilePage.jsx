import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiPhone, FiCalendar, FiEdit2, FiSave, FiShield, FiBell, FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.full_name || user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: user?.phone || '+91 9876543210',
    dob: user?.dob || '1990-01-15',
    gender: user?.gender || 'Male',
    bloodGroup: user?.bloodGroup || 'O+',
    allergies: user?.allergies || 'None',
    emergencyContact: user?.emergencyContact || '+91 8765432109',
  });
  const [activeTab, setActiveTab] = useState('personal');

  const handleSave = () => {
    updateUser({ ...user, ...form });
    setEditing(false);
    toast.success('Profile updated! ✅');
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: <FiUser /> },
    { id: 'medical', label: 'Medical Info', icon: <FiShield /> },
    { id: 'settings', label: 'Settings', icon: <FiBell /> },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>👤 My Profile</h1>
          <p>Manage your personal and medical information</p>
        </div>
        {!editing ? (
          <button className="btn btn-primary" onClick={() => setEditing(true)}><FiEdit2 /> Edit Profile</button>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-outline" onClick={() => setEditing(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}><FiSave /> Save</button>
          </div>
        )}
      </div>

      {/* Profile Header Card */}
      <div className="card" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: '2rem', fontWeight: 700,
        }}>
          {form.name[0]?.toUpperCase()}
        </div>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{form.name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{form.email}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <span className="badge badge-active">Active</span>
            <span className="badge" style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}>
              {user?.role === 'admin' ? 'Admin' : 'Patient'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 2 }}>
        {tabs.map(t => (
          <button key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: '10px 20px', borderRadius: '8px 8px 0 0',
              background: activeTab === t.id ? 'var(--bg-card)' : 'transparent',
              border: activeTab === t.id ? '1px solid var(--border)' : '1px solid transparent',
              borderBottom: activeTab === t.id ? '1px solid var(--bg-card)' : 'none',
              marginBottom: -2,
              color: activeTab === t.id ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Personal Info */}
      {activeTab === 'personal' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>Personal Information</h3>
          <div className="grid-2">
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} disabled={!editing} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input value={form.email} disabled />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} disabled={!editing} />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} disabled={!editing} />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} disabled={!editing}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Emergency Contact</label>
              <input value={form.emergencyContact} onChange={e => setForm({ ...form, emergencyContact: e.target.value })} disabled={!editing} />
            </div>
          </div>
        </div>
      )}

      {/* Medical Info */}
      {activeTab === 'medical' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>Medical Information</h3>
          <div className="grid-2">
            <div className="form-group">
              <label>Blood Group</label>
              <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })} disabled={!editing}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Allergies</label>
              <input value={form.allergies} onChange={e => setForm({ ...form, allergies: e.target.value })} disabled={!editing} placeholder="e.g. Penicillin, Peanuts" />
            </div>
          </div>
        </div>
      )}

      {/* Settings */}
      {activeTab === 'settings' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>Notification Settings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Medicine Reminders', desc: 'Get notified before each dose', on: true },
              { label: 'Missed Dose Alerts', desc: 'Alert when a dose is missed', on: true },
              { label: 'Refill Reminders', desc: 'Notify when medicine stock is low', on: false },
              { label: 'Health Tips', desc: 'Daily health tips from AI', on: true },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <p style={{ fontWeight: 500 }}>{s.label}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{s.desc}</p>
                </div>
                <div style={{
                  width: 44, height: 24, borderRadius: 12,
                  background: s.on ? 'var(--primary)' : 'var(--border)',
                  position: 'relative', cursor: 'pointer', transition: 'background 0.2s',
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', background: '#fff',
                    position: 'absolute', top: 3,
                    left: s.on ? 23 : 3, transition: 'left 0.2s',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
