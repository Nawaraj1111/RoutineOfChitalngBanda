import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section style={{
      marginTop: 70, minHeight: '90vh',
      background: 'linear-gradient(135deg, rgba(45,90,61,0.88), rgba(26,26,46,0.85))',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', color: 'white', position: 'relative', overflow: 'hidden', padding: '2rem'
    }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35, zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(to top, #f8f9fa, transparent)', zIndex: 1 }} />
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 750, animation: 'fadeInUp 1s ease' }}>
        <span style={{ display: 'inline-block', background: '#d4a574', color: 'white', padding: '0.4rem 1.2rem', borderRadius: 50, fontSize: '0.8rem', fontWeight: 600, marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: 1 }}>
          📍 Makwanpur, Nepal
        </span>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.2rem, 6vw, 3.8rem)', marginBottom: '1rem', lineHeight: 1.1, textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
          Discover Chitlang
        </h1>
        <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)', opacity: 0.95, maxWidth: 600, margin: '0 auto 2rem' }}>
          Experience the ancient Newari village nestled in the Mahabharat range. A perfect blend of history, culture, and natural beauty just 22km from Kathmandu.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/hotels" className="btn btn-primary">🔍 Find Hotels</Link>
          <Link to="/about" className="btn btn-outline">📅 Explore More</Link>
        </div>
      </div>
    </section>
  );
}
