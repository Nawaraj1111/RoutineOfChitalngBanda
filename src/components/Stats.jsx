import { stats } from '../data/data';

export default function Stats() {
  return (
    <section style={{ padding: '2rem 2rem 0' }}>
      <div style={{
        background: '#1a1a2e', color: 'white', borderRadius: 16, padding: '2.5rem 2rem',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem',
        textAlign: 'center', maxWidth: 1100, margin: '-3rem auto 0', position: 'relative', zIndex: 10
      }}>
        {stats.map((s, i) => (
          <div key={i}>
            <h3 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', color: '#d4a574', fontFamily: "'Playfair Display', serif", margin: 0 }}>{s.value}</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '0.3rem' }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
