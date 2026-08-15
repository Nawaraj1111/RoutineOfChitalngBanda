import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Hotels', path: '/hotels' },
    { label: 'News', path: '/news' },
    { label: 'Attractions', path: '/attractions' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const active = (p) => location.pathname === p;

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 1000,
      background: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem' }}>
        <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: '#f02d0a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          Routine of Chitlang Banda
        </Link>

        <ul className="hide-mobile" style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
          {links.map(l => (
            <li key={l.path}>
              <Link to={l.path} style={{
                textDecoration: 'none',
                color: active(l.path) ? '#2d5a3d' : '#1a1a2e',
                fontWeight: active(l.path) ? 600 : 500,
                fontSize: '0.9rem',
                paddingBottom: '0.2rem',
                borderBottom: active(l.path) ? '2px solid #2d5a3d' : '2px solid transparent',
                transition: 'all 0.3s ease'
              }}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileOpen && (
        <div style={{ background: 'white', padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', borderTop: '1px solid #eee' }}>
          {links.map(l => (
            <Link key={l.path} to={l.path} onClick={() => setMobileOpen(false)} style={{
              textDecoration: 'none',
              color: active(l.path) ? '#2d5a3d' : '#1a1a2e',
              fontWeight: active(l.path) ? 600 : 500,
              fontSize: '1rem',
              padding: '0.4rem 0'
            }}>{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
