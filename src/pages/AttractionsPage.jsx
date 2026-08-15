import { useState } from 'react';
import { attractions, modalData } from '../data/data';

export default function AttractionsPage() {
  const [modalKey, setModalKey] = useState(null);
  const data = modalKey ? modalData[modalKey] : null;

  return (
    <div style={{ paddingTop: 80 }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>
        <div className="section-header">
          <h2>Top Attractions</h2>
          <div className="divider" />
          <p>Must-visit places in and around Chitlang</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {attractions.map(a => (
            <div key={a.key} onClick={() => setModalKey(a.key)} style={{ position: 'relative', height: 260, borderRadius: 15, overflow: 'hidden', cursor: 'pointer' }}>
              <img src={a.img} alt={a.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseEnter={e => e.target.style.transform = 'scale(1.1)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)', padding: '2rem 1.2rem 1.2rem', color: 'white' }}>
                <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.2rem' }}>{a.emoji} {a.title}</h3>
                <p style={{ fontSize: '0.85rem', opacity: 0.9, margin: 0 }}>{a.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalKey && data && (
        <div onClick={() => setModalKey(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 20, maxWidth: 500, width: '100%', maxHeight: '80vh', overflowY: 'auto', padding: '2rem', position: 'relative' }}>
            <button onClick={() => setModalKey(null)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer' }}>✕</button>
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
      )}
    </div>
  );
}
