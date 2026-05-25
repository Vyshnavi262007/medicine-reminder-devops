import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiShield, FiClock, FiMessageCircle, FiActivity, FiArrowRight, FiStar, FiHeart, FiSun, FiMoon, FiCheckCircle } from 'react-icons/fi';

export default function LandingPage() {
  const { token } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const features = [
    { icon: <FiClock />, title: 'Smart Reminders', desc: 'AI-powered scheduling that adapts to your routine and never lets you miss a dose.', color: '#06b6d4' },
    { icon: <FiMessageCircle />, title: 'AI Health Chat', desc: 'Get instant answers about medications, side effects, and health tips from our AI assistant.', color: '#8b5cf6' },
    { icon: <FiShield />, title: 'Emergency SOS', desc: 'One-tap emergency alerts sent to your contacts with your live location.', color: '#ef4444' },
    { icon: <FiActivity />, title: 'Health Tracking', desc: 'Monitor your medication adherence and health statistics with detailed analytics.', color: '#10b981' },
  ];

  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '99.9%', label: 'Uptime' },
    { value: '2M+', label: 'Reminders Sent' },
    { value: '4.9★', label: 'User Rating' },
  ];

  const testimonials = [
    { name: 'Dr. Sarah Chen', role: 'Cardiologist', text: 'MediCare AI has revolutionized how my patients manage their medications. The adherence rates have improved dramatically.' },
    { name: 'Rajesh Kumar', role: 'Patient', text: 'I used to miss my blood pressure meds regularly. MediCare AI sends timely reminders and the chatbot answers all my health questions.' },
    { name: 'Priya Sharma', role: 'Caregiver', text: 'Managing my mother\'s 6 daily medications was stressful. The emergency SOS feature gives our family peace of mind.' },
  ];

  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 32px',
        background: 'var(--glass)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', color: '#fff',
          }}>💊</div>
          <span style={{ fontWeight: 700, fontSize: '1.2rem', background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            MediCare AI
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          {token ? (
            <Link to="/dashboard" className="btn btn-primary">
              Dashboard <FiArrowRight />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Get Started <FiArrowRight /></Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 32px 80px',
        background: 'linear-gradient(135deg, var(--bg-primary) 0%, #1e1b4b 50%, var(--bg-primary) 100%)',
        position: 'relative', textAlign: 'center',
      }}>
        {/* Animated gradient orbs */}
        <div style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
          top: '10%', left: '-5%', filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
          bottom: '10%', right: '-5%', filter: 'blur(40px)',
        }} />

        <div style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 18px', borderRadius: 50,
            background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)',
            fontSize: '0.85rem', color: '#06b6d4', fontWeight: 500, marginBottom: 24,
          }}>
            <FiStar /> AI-Powered Healthcare Platform
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 800, lineHeight: 1.15,
            marginBottom: 20,
            background: 'linear-gradient(135deg, #f1f5f9 0%, #06b6d4 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Never Miss a Dose.<br />Stay Healthy Always.
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 36px',
            lineHeight: 1.7,
          }}>
            Your intelligent health companion that manages medicine schedules,
            provides AI-powered health insights, and keeps you connected to emergency care.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to={token ? '/dashboard' : '/register'} className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem', borderRadius: 12 }}>
              {token ? 'Go to Dashboard' : 'Start Free Today'} <FiArrowRight />
            </Link>
            <a href="#features" className="btn btn-outline" style={{ padding: '14px 32px', fontSize: '1.05rem', borderRadius: 12 }}>
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20,
            marginTop: 64, padding: '28px 20px',
            background: 'var(--glass)', backdropFilter: 'blur(20px)',
            borderRadius: 16, border: '1px solid var(--border)',
          }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {s.value}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{
        padding: '100px 32px',
        background: 'var(--bg-primary)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 12 }}>
              Everything You Need for{' '}
              <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Better Health
              </span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 550, margin: '0 auto', fontSize: '1.05rem' }}>
              Comprehensive health management powered by artificial intelligence
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24 }}>
            {features.map((f, i) => (
              <div key={i} className="card" style={{ padding: 32, textAlign: 'center', cursor: 'default' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 16,
                  background: `${f.color}1a`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.6rem', color: f.color,
                  margin: '0 auto 20px',
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{
        padding: '100px 32px',
        background: 'var(--bg-secondary)',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 12 }}>
              How It{' '}
              <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Works</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40 }}>
            {[
              { step: '01', title: 'Add Medicines', desc: 'Enter your prescriptions or upload them for AI extraction.' },
              { step: '02', title: 'Set Reminders', desc: 'Configure smart schedules with customizable alerts.' },
              { step: '03', title: 'Stay on Track', desc: 'Get notified, track adherence, and chat with AI anytime.' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '3rem', fontWeight: 900,
                  background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  marginBottom: 16,
                }}>{s.step}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 32px', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 12 }}>
              Loved by{' '}
              <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Thousands
              </span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ padding: 28 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, j) => (
                    <FiStar key={j} style={{ color: '#f59e0b', fill: '#f59e0b', fontSize: '0.9rem' }} />
                  ))}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: '1rem',
                  }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{t.name}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '100px 32px', textAlign: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)', filter: 'blur(60px)',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <FiHeart style={{ fontSize: '2.5rem', color: '#ef4444', marginBottom: 20 }} />
          <h2 style={{ fontSize: '2.2rem', fontWeight: 700, marginBottom: 16, color: '#f1f5f9' }}>
            Start Your Health Journey Today
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: 500, margin: '0 auto 32px', fontSize: '1.05rem' }}>
            Join thousands of users who trust MediCare AI for their daily health management.
          </p>
          <Link to={token ? '/dashboard' : '/register'} className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem', borderRadius: 12 }}>
            {token ? 'Go to Dashboard' : 'Get Started — It\'s Free'} <FiArrowRight />
          </Link>
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 24, color: '#64748b', fontSize: '0.85rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiCheckCircle style={{ color: '#10b981' }} /> Free Forever</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiCheckCircle style={{ color: '#10b981' }} /> No Credit Card</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiCheckCircle style={{ color: '#10b981' }} /> HIPAA Compliant</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '32px', textAlign: 'center',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
        color: 'var(--text-muted)', fontSize: '0.85rem',
      }}>
        <p>© 2026 MediCare AI. All rights reserved. Built with ❤️ for better healthcare.</p>
      </footer>
    </div>
  );
}
