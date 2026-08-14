import { useEffect, useRef } from 'react';
import { FaSun, FaUtensils, FaHiking, FaCheese, FaWater, FaFire } from 'react-icons/fa';
import { routines } from '../data/data';

const iconMap = {
  FaSun, FaUtensils, FaHiking, FaCheese, FaWater, FaFire
};

export default function Routine() {
  const headerRef = useRef();
  const gridRef = useRef();

  useEffect(() => {
    const observers = [];
    [headerRef, gridRef].forEach(ref => {
      const el = ref.current;
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
        { threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <section id="routine" style={{ maxWidth: 1200, margin: '0 auto', padding: '5rem 2rem' }}>
      <div ref={headerRef} className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--primary)' }}>
          Daily Routine of Chitlang Banda
        </h2>
        <div style={{ width: 60, height: 4, background: 'var(--accent)', margin: '1rem auto', borderRadius: 2 }} />
        <p style={{ color: '#666', fontSize: '1.1rem' }}>A perfect day exploring the hidden gem of Nepal</p>
      </div>

      <div ref={gridRef} className="animate-on-scroll" style={{
        background: 'var(--white)',
        borderRadius: 20,
        padding: '3rem 2rem',
        boxShadow: 'var(--shadow)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {routines.map((r, i) => {
            const Icon = iconMap[r.icon];
            return (
              <div key={i} style={{
                background: 'linear-gradient(145deg, #f8f9fa, #ffffff)',
                borderRadius: 15,
                padding: '2rem',
                borderLeft: '4px solid var(--primary)',
                transition: 'var(--transition)',
                position: 'relative',
                overflow: 'hidden'
              }} className="card-hover">
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 100,
                  height: 100,
                  background: 'var(--primary)',
                  opacity: 0.05,
                  borderRadius: '0 0 0 100%'
                }} />
                <span style={{
                  display: 'inline-block',
                  background: 'var(--primary)',
                  color: 'var(--white)',
                  padding: '0.3rem 1rem',
                  borderRadius: 20,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: '1rem'
                }}>
                  <Icon style={{ marginRight: 6 }} /> {r.time}
                </span>
                <h3 style={{ color: 'var(--dark)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>{r.title}</h3>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
