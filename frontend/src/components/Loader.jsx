export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="loading" style={{ flexDirection: 'column', gap: 16 }}>
      <div className="spinner"></div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{text}</p>
    </div>
  );
}
