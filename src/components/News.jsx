import { useEffect, useRef } from 'react';
import { FaCalendar, FaArrowRight, FaRoad, FaLeaf, FaGraduationCap, FaPepperHot, FaHome, FaFish } from 'react-icons/fa';
import { news, modalData } from '../data/data';

const iconMap = { FaRoad, FaLeaf, FaGraduationCap, FaPepperHot, FaHome, FaFish };

export default function News({ onOpenModal }) {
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
    <section id="news" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem 5rem' }}>
      <div ref={headerRef} className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--primary)' }}>
          Latest News & Updates
        </h2>
        <div style={{ width: 60, height: 4, background: 'var(--accent)', margin: '1rem auto', borderRadius: 2 }} />
        <p style={{ color: '#666', fontSize: '1.1rem' }}>Stay updated with Chitlang's latest happenings</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        {news.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <div key={item.id} style={{
              background: 'var(--white)',
              borderRadius: 15,
              overflow: 'hidden',
              boxShadow: 'var(--shadow)',
              transition: 'var(--transition)'
            }} className="news-card-hover">
              <div style={{
                height: 200,
                background: item.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--white)',
                fontSize: '2.5rem'
              }}>
                <Icon />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaCalendar /> {item.date}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--dark)', lineHeight: 1.4 }}>{item.title}</h3>
                <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: '1rem' }}>{item.desc}</p>
                <button onClick={() => onOpenModal(item.modalKey)} style={{
                  color: 'var(--primary)',
                  background: 'none',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  cursor: 'pointer',
                  fontFamily: "'Poppins', sans-serif",
                  padding: 0
                }} className="read-more-btn">
                  Read More <FaArrowRight />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
