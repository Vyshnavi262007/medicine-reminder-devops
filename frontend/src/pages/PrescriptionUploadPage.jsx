import { useState, useRef } from 'react';
import { FiUpload, FiFile, FiTrash2, FiEye, FiDownload, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const mockPrescriptions = [
  { id: 1, filename: 'prescription_dr_sharma.pdf', doctor: 'Dr. A. Sharma', date: '2026-05-20', size: '1.2 MB', status: 'processed' },
  { id: 2, filename: 'blood_test_report.pdf', doctor: 'City Lab', date: '2026-05-15', size: '0.8 MB', status: 'processed' },
  { id: 3, filename: 'prescription_may.jpg', doctor: 'Dr. R. Patel', date: '2026-05-10', size: '2.1 MB', status: 'pending' },
];

export default function PrescriptionUploadPage() {
  const [prescriptions, setPrescriptions] = useState(mockPrescriptions);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleUpload = (files) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setTimeout(() => {
      const newItems = Array.from(files).map((f, i) => ({
        id: Date.now() + i,
        filename: f.name,
        doctor: 'Unknown',
        date: new Date().toISOString().split('T')[0],
        size: (f.size / (1024 * 1024)).toFixed(1) + ' MB',
        status: 'pending',
      }));
      setPrescriptions(prev => [...newItems, ...prev]);
      setUploading(false);
      toast.success(`${files.length} file(s) uploaded! 📄`);
    }, 1500);
  };

  const handleDelete = (id) => {
    setPrescriptions(prev => prev.filter(p => p.id !== id));
    toast.success('Prescription removed');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>📋 Prescriptions</h1>
          <p>Upload and manage your medical prescriptions</p>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`upload-area ${dragOver ? 'drag-over' : ''}`}
        style={{
          marginBottom: 28,
          borderColor: dragOver ? 'var(--primary)' : undefined,
          background: dragOver ? 'rgba(6,182,212,0.05)' : undefined,
        }}
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(e.dataTransfer.files); }}
      >
        <input ref={fileRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png" style={{ display: 'none' }} onChange={e => handleUpload(e.target.files)} />
        <div className="upload-icon"><FiUpload /></div>
        <h3 style={{ marginBottom: 8 }}>{uploading ? 'Uploading...' : 'Drop files here or click to upload'}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Supports PDF, JPG, PNG • Max 10MB per file</p>
        {uploading && (
          <div style={{ width: 200, height: 4, background: 'var(--border)', borderRadius: 2, margin: '16px auto 0', overflow: 'hidden' }}>
            <div style={{ width: '60%', height: '100%', background: 'var(--primary)', borderRadius: 2, animation: 'loading 1.5s infinite' }} />
          </div>
        )}
      </div>

      {/* AI Feature Card */}
      <div className="card" style={{ marginBottom: 28, background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(6,182,212,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: '2rem' }}>🤖</div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>AI Prescription Scanner</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Our AI automatically extracts medicine names, dosages, and schedules from uploaded prescriptions.
            </p>
          </div>
        </div>
      </div>

      {/* Prescription List */}
      <h3 style={{ marginBottom: 16, fontSize: '1.1rem', fontWeight: 600 }}>Your Prescriptions</h3>
      {prescriptions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No prescriptions yet</h3>
          <p>Upload your first prescription above</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {prescriptions.map(p => (
            <div key={p.id} className="prescription-card">
              <div className="prescription-icon"><FiFile /></div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{p.filename}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  {p.doctor} • {p.date} • {p.size}
                </p>
              </div>
              <span className={`badge ${p.status === 'processed' ? 'badge-completed' : 'badge-pending'}`}>
                {p.status === 'processed' ? <><FiCheck /> Processed</> : 'Processing...'}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-outline btn-sm" title="View"><FiEye /></button>
                <button className="btn btn-outline btn-sm" title="Download"><FiDownload /></button>
                <button className="btn btn-sm" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: 'none' }} onClick={() => handleDelete(p.id)} title="Delete"><FiTrash2 /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
