import { useState, useRef, useEffect } from 'react';
import { FiSend, FiTrash2, FiInfo } from 'react-icons/fi';

const quickPrompts = [
  'What are the side effects of Metformin?',
  'How to manage high blood pressure?',
  'Can I take Vitamin D with calcium?',
  'What foods to avoid with diabetes?',
  'How to improve sleep quality?',
  'When should I take antibiotics?',
];

export default function ChatBotPage() {
  const [messages, setMessages] = useState([
    { text: "Hello! 👋 I'm your AI Health Assistant. I can help you with:\n\n• Medicine information & side effects\n• Health tips & wellness advice\n• Drug interactions\n• General health queries\n\nHow can I help you today?", type: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { text: msg, type: 'user' }]);
    setInput('');
    setLoading(true);

    // Simulated AI response
    setTimeout(() => {
      const responses = {
        'metformin': "**Metformin** is commonly used for Type 2 diabetes.\n\n**Common side effects:**\n• Nausea, vomiting\n• Stomach upset, diarrhea\n• Metallic taste\n\n💡 **Tip:** Take with food to reduce stomach issues. Stay hydrated!",
        'blood pressure': "**Managing High Blood Pressure:**\n\n1. 🧂 Reduce sodium intake\n2. 🏃 Exercise 30 min/day\n3. 🍎 DASH diet (fruits, veggies, whole grains)\n4. 😌 Manage stress\n5. 💊 Take medication as prescribed\n\n⚠️ Monitor BP regularly!",
        'vitamin d': "**Vitamin D & Calcium:**\n\nYes! They work great together. Vitamin D helps your body absorb calcium better.\n\n💡 **Best practice:**\n• Take Vitamin D with a fatty meal\n• Space calcium doses throughout the day\n• Recommended: 1000-2000 IU Vitamin D daily",
        'default': "That's a great question! Here's what I can tell you:\n\n💡 For specific medical advice, always consult your healthcare provider. I can provide general health information and medicine details.\n\nWould you like to know about:\n• Medicine side effects\n• Drug interactions\n• General health tips"
      };

      const key = Object.keys(responses).find(k => msg.toLowerCase().includes(k));
      setMessages(prev => [...prev, { text: responses[key] || responses.default, type: 'bot' }]);
      setLoading(false);
    }, 1200);
  };

  const clearChat = () => {
    setMessages([{ text: "Chat cleared! How can I help you? 🩺", type: 'bot' }]);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>🤖 AI Health Assistant</h1>
          <p>Ask me anything about health and medicines</p>
        </div>
        <button className="btn btn-outline" onClick={clearChat}><FiTrash2 /> Clear Chat</button>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 320px', alignItems: 'flex-start' }}>
        {/* Chat Area */}
        <div className="card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 200px)', minHeight: 500 }}>
          <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                maxWidth: '80%', padding: '12px 16px', borderRadius: 14,
                fontSize: '0.92rem', lineHeight: 1.6, whiteSpace: 'pre-wrap',
                ...(m.type === 'bot' ? {
                  background: 'var(--bg-input)', alignSelf: 'flex-start', borderBottomLeftRadius: 4,
                } : {
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: '#fff',
                  alignSelf: 'flex-end', borderBottomRightRadius: 4,
                }),
              }}>
                {m.text}
              </div>
            ))}
            {loading && (
              <div style={{ padding: '12px 16px', background: 'var(--bg-input)', borderRadius: 14, alignSelf: 'flex-start', borderBottomLeftRadius: 4 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 8, height: 8, borderRadius: '50%', background: 'var(--text-muted)',
                      animation: `pulse 1.4s ${i * 0.2}s infinite ease-in-out`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10 }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              placeholder="Type your health question..."
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              style={{ flex: 1 }}
            />
            <button className="btn btn-primary" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
              <FiSend />
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              ⚡ Quick Questions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {quickPrompts.map((q, i) => (
                <button key={i} className="btn btn-outline btn-sm" onClick={() => sendMessage(q)} style={{ textAlign: 'left', justifyContent: 'flex-start', whiteSpace: 'normal', lineHeight: 1.4 }}>
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.08))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <FiInfo style={{ color: 'var(--primary)' }} />
              <h4 style={{ fontSize: '0.92rem', fontWeight: 600 }}>Disclaimer</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>
              This AI assistant provides general health information only. Always consult a qualified healthcare professional for medical advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
