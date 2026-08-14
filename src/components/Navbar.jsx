import { useState, useEffect } from 'react';
import { FaMountain, FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navLinks = [
    { label: 'Daily Routine', href: '#routine' },
    { label: 'Hotels', href: '#hotels' },
    { label: 'News', href: '#news' },
    { label: 'Attractions', href: '#attractions' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
      zIndex: 1000,
      boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.1)' : '0 2px 20px rgba(0,0,0,0.05)',
      transition: 'var(--transition)'
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <a href="#" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.8rem',
          fontWeight: 700,
          color: 'var(--primary)',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <FaMountain color="var(--accent)" /> Chitlang Banda
        </a>

        <ul className="hide-mobile" style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none'
        }}>
          {navLinks.map(link => (
            <li key={link.href}>
              <button onClick={() => scrollTo(link.href)} style={{
                background: 'none',
                border: 'none',
                color: 'var(--dark)',
                fontWeight: 500,
                fontSize: '0.95rem',
                cursor: 'pointer',
                fontFamily: "'Poppins', sans-serif",
                position: 'relative',
                padding: '0.2rem 0'
              }} className="nav-btn">
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="hide-mobile" style={{ display: 'none' }} />

        <div style={{ display: 'none' }} className="mobile-toggle">
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: 'var(--dark)'
          }}>
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div style={{
          background: 'white',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          {navLinks.map(link => (
            <button key={link.href} onClick={() => scrollTo(link.href)} style={{
              background: 'none',
              border: 'none',
              color: 'var(--dark)',
              fontWeight: 500,
              fontSize: '1rem',
              cursor: 'pointer',
              fontFamily: "'Poppins', sans-serif",
              textAlign: 'left',
              padding: '0.5rem 0'
            }}>
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
