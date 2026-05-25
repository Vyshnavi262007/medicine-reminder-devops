import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { FiUsers, FiPackage, FiActivity, FiTrendingUp, FiTrash2, FiSearch, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';

const mockUsers = [
  { id: 1, name: 'Priya Sharma', email: 'priya@email.com', role: 'user', medicines: 8, joinDate: '2026-04-10', status: 'active' },
  { id: 2, name: 'Rajesh Kumar', email: 'rajesh@email.com', role: 'user', medicines: 5, joinDate: '2026-03-22', status: 'active' },
  { id: 3, name: 'Anita Reddy', email: 'anita@email.com', role: 'user', medicines: 3, joinDate: '2026-05-01', status: 'active' },
  { id: 4, name: 'Vikram Singh', email: 'vikram@email.com', role: 'admin', medicines: 0, joinDate: '2026-01-15', status: 'active' },
  { id: 5, name: 'Dr. Sarah Chen', email: 'sarah@email.com', role: 'user', medicines: 12, joinDate: '2026-02-28', status: 'inactive' },
];

const mockAnalytics = [
  { icon: <FiUsers />, label: 'Total Users', value: '2,847', change: '+12%', color: 'blue' },
  { icon: <FiPackage />, label: 'Total Medicines', value: '8,432', change: '+8%', color: 'green' },
  { icon: <FiActivity />, label: 'Active Reminders', value: '15,291', change: '+18%', color: 'purple' },
  { icon: <FiTrendingUp />, label: 'Adherence Rate', value: '87.3%', change: '+3%', color: 'orange' },
];

export default function AdminDashboard() {
  const { isAdmin } = useAuth();
  const [users, setUsers] = useState(mockUsers);
  const [search, setSearch] = useState('');

  // Allow access even without backend (for demo)
  // if (!isAdmin) return <Navigate to="/dashboard" replace />;

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    toast.success('User removed');
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1><FiShield style={{ color: 'var(--accent)' }} /> Admin Dashboard</h1>
          <p>System overview and user management</p>
        </div>
      </div>

      {/* Analytics */}
      <div className="stats-grid">
        {mockAnalytics.map((a, i) => (
          <div key={i} className="stat-card">
            <div className={`stat-icon ${a.color}`}>{a.icon}</div>
            <div className="stat-info">
              <h3>{a.value}</h3>
              <p>{a.label}</p>
            </div>
            <span style={{ marginLeft: 'auto', color: 'var(--success)', fontSize: '0.82rem', fontWeight: 600 }}>{a.change}</span>
          </div>
        ))}
      </div>

      {/* Charts Area (Placeholder) */}
      <div className="grid-2" style={{ marginBottom: 28 }}>
        <div className="card" style={{ minHeight: 220 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 20 }}>📈 User Growth</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140, padding: '0 10px' }}>
            {[35, 45, 42, 58, 65, 72, 68, 80, 85, 78, 92, 100].map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: '100%', height: `${h}%`, borderRadius: '4px 4px 0 0',
                  background: `linear-gradient(180deg, var(--primary), var(--accent))`,
                  opacity: 0.7 + (h / 333), transition: 'height 0.3s',
                  minHeight: 4,
                }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
          </div>
        </div>

        <div className="card" style={{ minHeight: 220 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 20 }}>📊 Medicine Types</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Tablets', pct: 62, color: '#06b6d4' },
              { label: 'Capsules', pct: 20, color: '#8b5cf6' },
              { label: 'Syrups', pct: 10, color: '#f59e0b' },
              { label: 'Injections', pct: 8, color: '#ef4444' },
            ].map((m, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
                  <span>{m.label}</span>
                  <span style={{ fontWeight: 600 }}>{m.pct}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${m.pct}%`, height: '100%', background: m.color, borderRadius: 3, transition: 'width 0.5s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>User Management</h3>
          <div style={{ position: 'relative', width: 280 }}>
            <FiSearch style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 34, fontSize: '0.85rem' }} />
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr><th>User</th><th>Email</th><th>Role</th><th>Medicines</th><th>Joined</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>
                      {u.name[0]}
                    </div>
                    {u.name}
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
                  <td><span className={`badge ${u.role === 'admin' ? 'badge-active' : 'badge-pending'}`}>{u.role}</span></td>
                  <td>{u.medicines}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.joinDate}</td>
                  <td><span className={`badge ${u.status === 'active' ? 'badge-completed' : 'badge-missed'}`}>{u.status}</span></td>
                  <td>
                    <button className="btn btn-sm" onClick={() => deleteUser(u.id)} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: 'none' }}>
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
