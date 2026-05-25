import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone, FiSun, FiMoon } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const { register, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Fill required fields'); return; }
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      toast.success('Account created! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <button className="theme-toggle" onClick={toggleTheme} style={{ position: 'fixed', top: 20, right: 20, zIndex: 10 }}>
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
      <div className="auth-card" style={{ animation: 'slideUp 0.5s ease' }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', color: '#fff', marginBottom: 16 }}>💊</div>
        </div>
        <h1>Create Account</h1>
        <p className="subtitle">Join MediCare AI for smarter health</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <div style={{ position: 'relative' }}>
              <FiUser style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="reg-name" placeholder="John Doe" value={form.name} onChange={e => update('name', e.target.value)} style={{ paddingLeft: 38 }} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="reg-email" type="email" placeholder="john@example.com" value={form.email} onChange={e => update('email', e.target.value)} style={{ paddingLeft: 38 }} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="reg-phone">Phone Number</label>
            <div style={{ position: 'relative' }}>
              <FiPhone style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="reg-phone" type="tel" placeholder="+91 9876543210" value={form.phone} onChange={e => update('phone', e.target.value)} style={{ paddingLeft: 38 }} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reg-pass">Password</label>
              <div style={{ position: 'relative' }}>
                <input id="reg-pass" type={showPass ? 'text' : 'password'} placeholder="Min 6 chars" value={form.password} onChange={e => update('password', e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="reg-confirm">Confirm</label>
              <input id="reg-confirm" type="password" placeholder="Repeat" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
