import { useState } from 'react';
import { FiAlertTriangle, FiPhone, FiPlus, FiTrash2, FiMapPin, FiUser, FiEdit2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const mockContacts = [
  { id: 1, name: 'Dr. A. Sharma', phone: '+91 98765 43210', relation: 'Doctor' },
  { id: 2, name: 'Anita Kumari', phone: '+91 87654 32109', relation: 'Family' },
  { id: 3, name: 'Rahul K.', phone: '+91 76543 21098', relation: 'Friend' },
];

export default function EmergencySOSPage() {
  const [contacts, setContacts] = useState(mockContacts);
  const [sosActive, setSosActive] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', relation: 'Family' });

  const triggerSOS = () => {
    setSosActive(true);
    toast.success('🆘 Emergency SOS triggered! Alerting contacts...', { duration: 5000 });
    setTimeout(() => setSosActive(false), 5000);
  };

  const addContact = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { toast.error('Name and phone required'); return; }
    setContacts(prev => [...prev, { ...form, id: Date.now() }]);
    setShowModal(false);
    setForm({ name: '', phone: '', relation: 'Family' });
    toast.success('Contact added! ✅');
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    toast.success('Contact removed');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>🆘 Emergency SOS</h1>
          <p>Quick emergency alerts and contact management</p>
        </div>
      </div>

      {/* SOS Button Area */}
      <div className="card" style={{ textAlign: 'center', padding: 48, marginBottom: 28, background: sosActive ? 'rgba(239,68,68,0.08)' : undefined }}>
        <h3 style={{ marginBottom: 8, fontSize: '1.2rem', fontWeight: 600 }}>
          {sosActive ? '🚨 SOS Alert Active!' : 'Press for Emergency'}
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 28, fontSize: '0.92rem' }}>
          {sosActive ? 'Your emergency contacts are being notified with your location' : 'This will alert all your emergency contacts with your current location'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button className="sos-btn" onClick={triggerSOS} disabled={sosActive}>
            <FiAlertTriangle style={{ fontSize: '2.5rem' }} />
            SOS
            <span>{sosActive ? 'Sending...' : 'Emergency'}</span>
          </button>
        </div>
        {sosActive && (
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--danger)', fontSize: '0.9rem' }}>
              <FiMapPin /> Sharing location
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--danger)', fontSize: '0.9rem' }}>
              <FiPhone /> Calling contacts
            </div>
          </div>
        )}
      </div>

      {/* Quick Dial */}
      <div className="card" style={{ marginBottom: 28, background: 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(245,158,11,0.08))', border: '1px solid rgba(239,68,68,0.15)' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 16 }}>🚑 Quick Dial</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          {[{ label: 'Ambulance', num: '108' }, { label: 'Police', num: '100' }, { label: 'Fire', num: '101' }].map((s) => (
            <a key={s.num} href={`tel:${s.num}`} className="btn btn-outline" style={{ justifyContent: 'center', padding: 14 }}>
              <FiPhone /> {s.label}: {s.num}
            </a>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Emergency Contacts</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}><FiPlus /> Add Contact</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {contacts.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>
              {c.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{c.name}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{c.phone} • {c.relation}</p>
            </div>
            <a href={`tel:${c.phone}`} className="btn btn-success btn-sm"><FiPhone /> Call</a>
            <button className="btn btn-sm" onClick={() => deleteContact(c.id)} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: 'none' }}><FiTrash2 /></button>
          </div>
        ))}
      </div>

      {/* Add Contact Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Add Emergency Contact</h2>
            <form onSubmit={addContact}>
              <div className="form-group">
                <label>Name</label>
                <input placeholder="Contact name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Relation</label>
                <select value={form.relation} onChange={e => setForm({ ...form, relation: e.target.value })}>
                  {['Family', 'Doctor', 'Friend', 'Neighbor', 'Other'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Add Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
