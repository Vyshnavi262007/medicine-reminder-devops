import { FiClock, FiCheck, FiX } from 'react-icons/fi';

export default function ReminderCard({ reminder, onTake, onSkip }) {
  const statusColors = {
    pending: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', color: '#f59e0b' },
    completed: { bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', color: '#10b981' },
    missed: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', color: '#ef4444' },
  };

  const status = statusColors[reminder.status] || statusColors.pending;

  return (
    <div className="card" style={{
      background: status.bg,
      borderColor: status.border,
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '16px 20px',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        background: `linear-gradient(135deg, ${status.color}33, ${status.color}1a)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem',
      }}>
        💊
      </div>
      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 2 }}>
          {reminder.medicine_name || reminder.name}
        </h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 4 }}>
          <FiClock style={{ fontSize: '0.8rem' }} />
          {reminder.time} — {reminder.dosage}
        </p>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <span className={`badge badge-${reminder.status}`}>
          {reminder.status}
        </span>
        {reminder.status === 'pending' && (
          <>
            {onTake && (
              <button className="btn btn-success btn-sm" onClick={() => onTake(reminder.id)} title="Mark as taken">
                <FiCheck />
              </button>
            )}
            {onSkip && (
              <button className="btn btn-outline btn-sm" onClick={() => onSkip(reminder.id)} title="Skip">
                <FiX />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
