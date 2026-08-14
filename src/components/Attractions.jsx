import { useEffect, useRef } from 'react';
import { FaLandmark, FaTint, FaAppleAlt, FaWater, FaCableCar, FaBridge } from 'react-icons/fa';
import { attractions } from '../data/data';

const iconMap = { FaLandmark, FaTint, FaAppleAlt, FaWater, FaCableCar, FaBridge };

export default function Attractions({ onOpenModal }) {
  const headerRef = useRef();

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="attractions" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem 5rem' }}>
      <div ref={headerRef} className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--primary)' }}>
          Top Attractions
        </h2>
        <div style={{ width: 60, height: 4, background: 'var(--accent)', margin: '1rem auto', borderRadius: 2 }} />
        <p style={{ color: '#666', fontSize: '1.1rem' }}>Must-visit places in and around Chitlang</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {attractions.map((a) => {
          const Icon = iconMap[a.icon];
          return (
            <div key={a.key} onClick={() => onOpenModal(a.key)} style={{
              position: 'relative',
              height: 300,
              borderRadius: 15,
              overflow: 'hidden',
              cursor: 'pointer'
            }} className="attraction-hover">
              <img src={a.img} alt={a.title} style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'var(--transition)'
              }} />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                padding: '2rem 1.5rem 1.5rem',
                color: 'var(--white)'
              }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>
                  <Icon style={{ marginRight: 8 }} /> {a.title}
                </h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{a.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
