import { useState } from 'react';
import { news, modalData } from '../data/data';

export default function NewsPage() {
  const [modalKey, setModalKey] = useState(null);
  const data = modalKey ? modalData[modalKey] : null;

  return (
    <div style={{ paddingTop: 80 }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>
        <div className="section-header">
          <h2>Latest News & Updates</h2>
          <div className="divider" />
          <p>Stay updated with Chitlang's latest happenings</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {news.map(item => (
            <div key={item.id} className="card">
              <div style={{ height: 180, background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                {item.emoji}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ color: '#d4a574', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.4rem' }}>📅 {item.date}</div>
                <h3 style={{ fontSize: '1rem', margin: '0 0 0.4rem', color: '#1a1a2e' }}>{item.title}</h3>
                <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '1rem', lineHeight: 1.5 }}>{item.desc}</p>
                <button onClick={() => setModalKey(item.modalKey)} style={{ color: '#2d5a3d', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", padding: 0 }}>
                  Read More →
                </button>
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
