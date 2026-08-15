import { routines } from '../data/data';

export default function Routine() {
  return (
    <section id="routine" className="container" style={{ padding: '5rem 2rem' }}>
      <div className="section-header">
        <h2>Daily Routine of Chitlang Banda</h2>
        <div className="divider" />
        <p>A perfect day exploring the hidden gem of Nepal</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {routines.map((r, i) => (
          <div key={i} className="card" style={{ padding: '1.8rem', borderLeft: '4px solid #2d5a3d', background: 'linear-gradient(145deg, #f8f9fa, #fff)' }}>
            <span style={{ display: 'inline-block', background: '#2d5a3d', color: 'white', padding: '0.25rem 0.8rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.8rem' }}>
              {r.emoji} {r.time}
            </span>
            <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.4rem', color: '#1a1a2e' }}>{r.title}</h3>
            <p style={{ color: '#666', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
