import { useState, useEffect, useRef } from 'react';
import { FaSearch, FaFilter, FaPhone, FaStar, FaCalendarCheck } from 'react-icons/fa';
import { FaTree, FaHotel, FaCheese, FaWater, FaHome, FaMountain } from 'react-icons/fa';
import { hotels } from '../data/data';

const iconMap = { FaTree, FaHotel, FaCheese, FaWater, FaHome, FaMountain };

export default function Hotels() {
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const headerRef = useRef();
  const sectionRef = useRef();

  useEffect(() => {
    const observers = [];
    [headerRef, sectionRef].forEach(ref => {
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

  const filtered = hotels.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = priceFilter === 'all' || h.type === priceFilter;
    return matchSearch && matchPrice;
  });

  const getBadge = (type) => {
    if (type === 'budget') return 'Budget';
    if (type === 'mid') return 'Mid-Range';
    return 'Luxury';
  };

  return (
    <section id="hotels" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem 5rem' }}>
      <div ref={headerRef} className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--primary)' }}>
          Best Hotels in Chitlang
        </h2>
        <div style={{ width: 60, height: 4, background: 'var(--accent)', margin: '1rem auto', borderRadius: 2 }} />
        <p style={{ color: '#666', fontSize: '1.1rem' }}>Find your perfect stay from budget homestays to luxury resorts</p>
      </div>

      <div ref={sectionRef} className="animate-on-scroll" style={{
        background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
        borderRadius: 20,
        padding: '3rem 2rem',
        color: 'var(--white)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: 500,
          height: 500,
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '50%'
        }} />

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <div style={{ flex: 1, minWidth: 250, position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
            <input
              type="text"
              placeholder="Search hotels by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 1rem 1rem 3rem',
                border: 'none',
                borderRadius: 10,
                fontSize: '1rem',
                fontFamily: "'Poppins', sans-serif",
                background: 'rgba(255,255,255,0.95)',
                color: 'var(--dark)'
              }}
            />
          </div>
          <div style={{ flex: 1, minWidth: 250, position: 'relative' }}>
            <FaFilter style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 1rem 1rem 3rem',
                border: 'none',
                borderRadius: 10,
                fontSize: '1rem',
                fontFamily: "'Poppins', sans-serif",
                background: 'rgba(255,255,255,0.95)',
                color: 'var(--dark)',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Prices</option>
              <option value="budget">Budget (Under NPR 2,000)</option>
              <option value="mid">Mid-Range (NPR 2,000-5,000)</option>
              <option value="luxury">Luxury (Above NPR 5,000)</option>
            </select>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          position: 'relative',
          zIndex: 1
        }}>
          {filtered.map(hotel => {
            const Icon = iconMap[hotel.icon];
            return (
              <div key={hotel.id} style={{
                background: 'var(--white)',
                borderRadius: 15,
                overflow: 'hidden',
                transition: 'var(--transition)',
                color: 'var(--dark)'
              }} className="hotel-card-hover">
                <div style={{
                  height: 200,
                  background: hotel.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--white)',
                  fontSize: '3rem',
                  position: 'relative'
                }}>
                  <Icon />
                  <span style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'var(--accent)',
                    color: 'var(--white)',
                    padding: '0.3rem 0.8rem',
                    borderRadius: 20,
                    fontSize: '0.8rem',
                    fontWeight: 600
                  }}>{getBadge(hotel.type)}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ color: '#ffc107', marginBottom: '0.5rem' }}>
                    {Array(hotel.rating).fill(0).map((_, i) => <FaStar key={i} style={{ display: 'inline' }} />)}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{hotel.name}</h3>
                  <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{hotel.desc}</p>
                  <div style={{ display: 'flex', gap: '1rem', margin: '0.5rem 0', fontSize: '0.9rem', color: '#666' }}>
                    <span><FaPhone style={{ color: 'var(--accent)', marginRight: 4 }} /> {hotel.phone}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                    {hotel.features.map((f, i) => (
                      <span key={i} style={{ background: '#f0f0f0', padding: '0.2rem 0.6rem', borderRadius: 10, fontSize: '0.75rem' }}>{f}</span>
                    ))}
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary)', marginTop: '0.5rem' }}>
                    NPR {hotel.price.toLocaleString()} <span style={{ fontSize: '0.9rem', fontWeight: 400, color: '#666' }}>per night</span>
                  </div>
                  <button onClick={() => alert(`Call ${hotel.phone} to book ${hotel.name}`)} style={{
                    width: '100%',
                    marginTop: '1rem',
                    padding: '0.7rem',
                    fontSize: '0.9rem',
                    borderRadius: 50,
                    border: 'none',
                    background: 'var(--accent)',
                    color: 'var(--white)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'var(--transition)'
                  }} className="btn-hover">
                    <FaCalendarCheck /> Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
