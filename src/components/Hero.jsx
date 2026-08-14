import { FaMapMarkerAlt, FaSearch, FaCalendarAlt } from 'react-icons/fa';

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section style={{
      marginTop: 70,
      minHeight: '90vh',
      background: 'linear-gradient(135deg, rgba(45,90,61,0.8), rgba(26,26,46,0.7)), url(https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920) center/cover',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'var(--white)',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem'
    }}>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 150,
        background: 'linear-gradient(to top, var(--light), transparent)'
      }} />
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: 800,
        animation: 'fadeInUp 1s ease'
      }}>
        <span style={{
          display: 'inline-block',
          background: 'var(--accent)',
          color: 'var(--white)',
          padding: '0.5rem 1.5rem',
          borderRadius: 50,
          fontSize: '0.9rem',
          fontWeight: 600,
          marginBottom: '1.5rem',
          textTransform: 'uppercase',
          letterSpacing: 1
        }}>
          <FaMapMarkerAlt style={{ marginRight: 6 }} /> Makwanpur, Nepal
        </span>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          marginBottom: '1rem',
          lineHeight: 1.1,
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Discover Chitlang
        </h1>
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          marginBottom: '2rem',
          opacity: 0.95
        }}>
          Experience the ancient Newari village nestled in the Mahabharat range. A perfect blend of history, culture, and natural beauty just 22km from Kathmandu.
        </p>
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button onClick={() => scrollTo('#hotels')} style={{
            padding: '1rem 2.5rem',
            borderRadius: 50,
            fontWeight: 600,
            fontSize: '1rem',
            cursor: 'pointer',
            border: 'none',
            background: 'var(--accent)',
            color: 'var(--white)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'var(--transition)'
          }} className="btn-hover">
            <FaSearch /> Find Hotels
          </button>
          <button onClick={() => scrollTo('#routine')} style={{
            padding: '1rem 2.5rem',
            borderRadius: 50,
            fontWeight: 600,
            fontSize: '1rem',
            cursor: 'pointer',
            border: '2px solid var(--white)',
            background: 'transparent',
            color: 'var(--white)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'var(--transition)'
          }} className="btn-outline-hover">
            <FaCalendarAlt /> View Routine
          </button>
        </div>
      </div>
    </section>
  );
}
