import { useState } from 'react';
import { FiCalendar, FiFilter, FiDownload, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const mockHistory = [
  { id: 1, medicine: 'Metformin 500mg', date: '2026-05-23', time: '08:00 AM', status: 'completed', takenAt: '08:05 AM' },
  { id: 2, medicine: 'Amlodipine 5mg', date: '2026-05-23', time: '08:00 AM', status: 'completed', takenAt: '08:05 AM' },
  { id: 3, medicine: 'Vitamin D3', date: '2026-05-22', time: '01:00 PM', status: 'missed', takenAt: null },
  { id: 4, medicine: 'Atorvastatin 10mg', date: '2026-05-22', time: '09:00 PM', status: 'completed', takenAt: '09:12 PM' },
  { id: 5, medicine: 'Metformin 500mg', date: '2026-05-22', time: '08:00 AM', status: 'completed', takenAt: '08:00 AM' },
  { id: 6, medicine: 'Omega-3 Fish Oil', date: '2026-05-21', time: '09:00 PM', status: 'completed', takenAt: '09:30 PM' },
  { id: 7, medicine: 'Vitamin D3', date: '2026-05-21', time: '01:00 PM', status: 'completed', takenAt: '01:15 PM' },
  { id: 8, medicine: 'Amlodipine 5mg', date: '2026-05-21', time: '08:00 AM', status: 'missed', takenAt: null },
  { id: 9, medicine: 'Metformin 500mg', date: '2026-05-20', time: '08:00 AM', status: 'completed', takenAt: '07:55 AM' },
  { id: 10, medicine: 'Atorvastatin 10mg', date: '2026-05-20', time: '09:00 PM', status: 'completed', takenAt: '09:00 PM' },
];

export default function MedicineHistoryPage() {
  const [filter, setFilter] = useState('all');
  const [dateRange, setDateRange] = useState('week');

  const filtered = mockHistory.filter(h => filter === 'all' || h.status === filter);
  const total = mockHistory.length;
  const completed = mockHistory.filter(h => h.status === 'completed').length;
  const missed = mockHistory.filter(h => h.status === 'missed').length;
  const rate = Math.round((completed / total) * 100);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>📋 Medicine History</h1>
          <p>Track your medication intake over time</p>
        </div>
        <button className="btn btn-outline"><FiDownload /> Export</button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon blue"><FiClock /></div>
          <div className="stat-info"><h3>{total}</h3><p>Total Reminders</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><FiCheckCircle /></div>
          <div className="stat-info"><h3>{completed}</h3><p>Completed</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><FiXCircle /></div>
          <div className="stat-info"><h3>{missed}</h3><p>Missed</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{rate}%</div>
          <div className="stat-info"><h3>Adherence</h3><p>Overall Rate</p></div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {['all', 'completed', 'missed'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'completed' ? '✅ Completed' : '❌ Missed'}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {['week', 'month', 'all'].map(d => (
            <button key={d} className={`btn btn-sm ${dateRange === d ? 'btn-primary' : 'btn-outline'}`} onClick={() => setDateRange(d)}>
              {d === 'week' ? 'This Week' : d === 'month' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0 }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Date</th>
                <th>Scheduled</th>
                <th>Taken At</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(h => (
                <tr key={h.id}>
                  <td style={{ fontWeight: 500 }}>💊 {h.medicine}</td>
                  <td>{h.date}</td>
                  <td>{h.time}</td>
                  <td>{h.takenAt || '—'}</td>
                  <td><span className={`badge badge-${h.status}`}>{h.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
