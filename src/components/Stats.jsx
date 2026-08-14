import { useEffect, useRef } from 'react';
import { stats } from '../data/data';

export default function Stats() {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ padding: '2rem 2rem 0' }}>
      <div ref={ref} className="animate-on-scroll" style={{
        background: 'var(--dark)',
        color: 'var(--white)',
        borderRadius: 20,
        padding: '3rem 2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '2rem',
        textAlign: 'center',
        maxWidth: 1200,
        margin: '0 auto'
      }}>
        {stats.map((s, i) => (
          <div key={i}>
            <h3 style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              color: 'var(--accent)',
              fontFamily: "'Playfair Display', serif"
            }}>{s.value}</h3>
            <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
