import { useState } from 'react';
import { FiPlus, FiSearch, FiFilter } from 'react-icons/fi';
import MedicineCard from '../components/MedicineCard';
import toast from 'react-hot-toast';

const mockMedicines = [
  { id: 1, name: 'Metformin', dosage: '500mg', type: 'Tablet', frequency: 'Twice daily', notes: 'Take with meals' },
  { id: 2, name: 'Amlodipine', dosage: '5mg', type: 'Tablet', frequency: 'Once daily', notes: 'Morning' },
  { id: 3, name: 'Vitamin D3', dosage: '60000 IU', type: 'Capsule', frequency: 'Weekly', notes: 'After lunch' },
  { id: 4, name: 'Atorvastatin', dosage: '10mg', type: 'Tablet', frequency: 'Once daily', notes: 'Before bed' },
  { id: 5, name: 'Omega-3', dosage: '1000mg', type: 'Capsule', frequency: 'Twice daily', notes: '' },
  { id: 6, name: 'Insulin Glargine', dosage: '10 units', type: 'Injection', frequency: 'Once daily', notes: 'Bedtime' },
];

export default function AddMedicinePage() {
  const [medicines, setMedicines] = useState(mockMedicines);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [editMed, setEditMed] = useState(null);
  const [form, setForm] = useState({ name: '', dosage: '', type: 'Tablet', frequency: 'Once daily', notes: '' });

  const types = ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Drops', 'Inhaler', 'Cream'];
  const frequencies = ['Once daily', 'Twice daily', 'Three times daily', 'Weekly', 'As needed'];

  const openAdd = () => { setEditMed(null); setForm({ name: '', dosage: '', type: 'Tablet', frequency: 'Once daily', notes: '' }); setShowModal(true); };
  const openEdit = (med) => { setEditMed(med); setForm({ ...med }); setShowModal(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name || !form.dosage) { toast.error('Name and dosage are required'); return; }
    if (editMed) {
      setMedicines(prev => prev.map(m => m.id === editMed.id ? { ...m, ...form } : m));
      toast.success('Medicine updated! ✅');
    } else {
      setMedicines(prev => [...prev, { ...form, id: Date.now() }]);
      toast.success('Medicine added! 💊');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
    toast.success('Medicine removed');
  };

  const filtered = medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>💊 My Medicines</h1>
          <p>Manage your medication inventory</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><FiPlus /> Add Medicine</button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 24, display: 'flex', gap: 12 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input placeholder="Search medicines..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <h3>No medicines found</h3>
          <p>Add your first medicine to get started</p>
          <button className="btn btn-primary" onClick={openAdd} style={{ marginTop: 16 }}><FiPlus /> Add Medicine</button>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map(m => (
            <MedicineCard key={m.id} medicine={m} onEdit={openEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editMed ? 'Edit Medicine' : 'Add New Medicine'}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Medicine Name</label>
                <input placeholder="e.g. Paracetamol" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Dosage</label>
                  <input placeholder="e.g. 500mg" value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    {types.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Frequency</label>
                <select value={form.frequency} onChange={e => setForm({ ...form, frequency: e.target.value })}>
                  {frequencies.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Notes (optional)</label>
                <textarea rows={2} placeholder="Any special instructions..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editMed ? 'Save Changes' : 'Add Medicine'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
