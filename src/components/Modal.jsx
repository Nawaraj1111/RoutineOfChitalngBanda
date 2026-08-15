import { modalData } from '../data/data';

export default function Modal({ modalKey, onClose }) {
  if (!modalKey || !modalData[modalKey]) return null;
  const data = modalData[modalKey];

  return (
    <div onClick={onClose} style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0,0,0,0.8)', zIndex: 2000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
      animation: 'fadeIn 0.3s'
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'white', borderRadius: 20, maxWidth: 500, width: '100%',
        maxHeight: '80vh', overflowY: 'auto', padding: '2rem', position: 'relative',
        animation: 'fadeInUp 0.3s'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#1a1a2e' }}>✕</button>
        <h2 style={{ color: '#2d5a3d', margin: '0 0 1rem', fontFamily: "'Playfair Display', serif", fontSize: '1.3rem' }}>{data.title}</h2>
        <p style={{ color: '#555', lineHeight: 1.7, fontSize: '0.9rem' }}>{data.content}</p>
        <ul style={{ margin: '1rem 0 0 1.2rem', color: '#555', fontSize: '0.85rem' }}>
          <li style={{ marginBottom: '0.4rem' }}>Best time: September–November, March–May</li>
          <li style={{ marginBottom: '0.4rem' }}>Entry fee: Free for most attractions</li>
          <li style={{ marginBottom: '0.4rem' }}>Guided tours available at homestays</li>
          <li>Photography allowed at all sites</li>
        </ul>
      </div>
    </div>
  );
}
