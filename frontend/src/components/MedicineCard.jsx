import { FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';

export default function MedicineCard({ medicine, onEdit, onDelete }) {
  const typeColors = {
    tablet: '#06b6d4',
    capsule: '#8b5cf6',
    syrup: '#f59e0b',
    injection: '#ef4444',
    drops: '#10b981',
    inhaler: '#3b82f6',
    cream: '#ec4899',
    default: '#06b6d4',
  };

  const color = typeColors[medicine.type?.toLowerCase()] || typeColors.default;

  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: `linear-gradient(90deg, ${color}, ${color}80)`,
      }} />
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginTop: 8 }}>
        <div style={{
          width: 52, height: 52, borderRadius: 12,
          background: `${color}1a`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.6rem', flexShrink: 0,
        }}>
          💊
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 4 }}>{medicine.name}</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 2 }}>
            {medicine.dosage} • {medicine.type || 'Tablet'}
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 4 }}>
            <FiClock style={{ fontSize: '0.75rem' }} />
            {medicine.frequency || 'Daily'}
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 14 }}>
        {onEdit && (
          <button className="btn btn-outline btn-sm" onClick={() => onEdit(medicine)}>
            <FiEdit2 /> Edit
          </button>
        )}
        {onDelete && (
          <button className="btn btn-sm" onClick={() => onDelete(medicine.id)} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: 'none' }}>
            <FiTrash2 /> Delete
          </button>
        )}
      </div>
    </div>
  );
}
