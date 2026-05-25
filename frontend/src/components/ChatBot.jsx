import { useState } from 'react';
import { chatbotAPI } from '../services/api';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI Health Assistant. Ask me about medicines, health tips, or symptoms! 🩺", type: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, type: 'user' }]);
    setInput('');
    setLoading(true);
    try {
      const res = await chatbotAPI.send(userMsg);
      setMessages(prev => [...prev, { text: res.data.response, type: 'bot' }]);
      if (res.data.health_tip) {
        setTimeout(() => {
          setMessages(prev => [...prev, { text: `💡 Tip: ${res.data.health_tip}`, type: 'bot' }]);
        }, 800);
      }
    } catch {
      setMessages(prev => [...prev, { text: "Sorry, I couldn't process that. Please try again.", type: 'bot' }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button className="chatbot-fab" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMessageCircle />}
      </button>
      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <h3>🤖 AI Health Assistant</h3>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.2rem' }}><FiX /></button>
          </div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.type}`}>{m.text}</div>
            ))}
            {loading && <div className="chat-msg bot">Typing...</div>}
          </div>
          <div className="chatbot-input">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask a health question..." onKeyDown={e => e.key === 'Enter' && send()} />
            <button onClick={send}><FiSend /></button>
          </div>
        </div>
      )}
    </>
  );
}
