import { FaTimes } from 'react-icons/fa';
import { modalData } from '../data/data';

export default function Modal({ modalKey, onClose }) {
  if (!modalKey || !modalData[modalKey]) return null;

  const data = modalData[modalKey];

  return (
    <div onClick={onClose} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0,0,0,0.8)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      animation: 'fadeIn 0.3s ease'
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: 'var(--white)',
        borderRadius: 20,
        maxWidth: 600,
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto',
        padding: '2rem',
        position: 'relative',
        animation: 'fadeInUp 0.3s ease'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          background: 'none',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer',
          color: 'var(--dark)'
        }}>
          <FaTimes />
        </button>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1rem', fontFamily: "'Playfair Display', serif" }}>
          {data.title}
        </h2>
        <p style={{ color: '#555', lineHeight: 1.8 }}>{data.content}</p>
        <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', color: '#555' }}>
          <li style={{ marginBottom: '0.5rem' }}>Best time to visit: September to November, March to May</li>
          <li style={{ marginBottom: '0.5rem' }}>Entry fee: Free for most attractions</li>
          <li style={{ marginBottom: '0.5rem' }}>Guided tours available at local homestays</li>
          <li>Photography allowed at all sites</li>
        </ul>
      </div>
    </div>
  );
}
