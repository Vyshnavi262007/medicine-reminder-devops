import { FiAlertTriangle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function EmergencyButton({ compact = false }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/emergency');
  };

  if (compact) {
    return (
      <button className="btn btn-danger" onClick={handleClick} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <FiAlertTriangle /> SOS
      </button>
    );
  }

  return (
    <button className="sos-btn" onClick={handleClick}>
      <FiAlertTriangle style={{ fontSize: '2.5rem' }} />
      SOS
      <span>Emergency</span>
    </button>
  );
}
