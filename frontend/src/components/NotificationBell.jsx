import { FiBell } from 'react-icons/fi';
import { useState } from 'react';

export default function NotificationBell({ count = 0, notifications = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="notif-bell" style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '1.3rem', cursor: 'pointer', position: 'relative' }}
      >
        <FiBell />
        {count > 0 && <span className="notif-badge">{count > 9 ? '9+' : count}</span>}
      </button>
      {open && (
        <div className="notif-dropdown" style={{
          position: 'absolute', top: '100%', right: 0, marginTop: 8,
          width: 320, maxHeight: 400, overflowY: 'auto',
          background: 'var(--bg-secondary)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)',
          zIndex: 200, animation: 'slideUp 0.2s'
        }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontWeight: 600, fontSize: '0.95rem' }}>
            Notifications
          </div>
          {notifications.length === 0 ? (
            <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No new notifications
            </div>
          ) : (
            notifications.map((n, i) => (
              <div key={i} style={{
                padding: '12px 16px', borderBottom: '1px solid var(--border)',
                fontSize: '0.88rem', cursor: 'pointer', transition: 'background 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ fontWeight: 500 }}>{n.title}</div>
                <div style={{ color: 'var(--text-muted)', marginTop: 2, fontSize: '0.82rem' }}>{n.time}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
