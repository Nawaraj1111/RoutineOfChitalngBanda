import { FaMountain, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaAmbulance, FaHospital, FaHelicopter, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer style={{
      background: 'var(--dark)',
      color: 'var(--white)',
      padding: '3rem 2rem 1rem',
      marginTop: '3rem'
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem'
      }}>
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaMountain /> Chitlang Banda
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.8, marginBottom: '1rem' }}>
            Discover the ancient Newari village nestled in the Mahabharat range. Experience authentic Nepali culture, organic living, and breathtaking natural beauty.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://www.facebook.com/profile.php?id=61592822871299" target="_blank" rel="noreferrer" style={{
              width: 40,
              height: 40,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--white)',
              textDecoration: 'none',
              transition: 'var(--transition)'
            }} className="social-hover"><FaFacebookF /></a>
            <a href="#" style={{
              width: 40,
              height: 40,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--white)',
              textDecoration: 'none',
              transition: 'var(--transition)'
            }} className="social-hover"><FaInstagram /></a>
            <a href="#" style={{
              width: 40,
              height: 40,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--white)',
              textDecoration: 'none',
              transition: 'var(--transition)'
            }} className="social-hover"><FaYoutube /></a>
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: 'var(--accent)' }}>Quick Links</h3>
          {[
            { label: 'Daily Routine', href: '#routine' },
            { label: 'Hotels & Stays', href: '#hotels' },
            { label: 'Latest News', href: '#news' },
            { label: 'Attractions', href: '#attractions' },
            { label: 'Contact Us', href: '#contact' },
          ].map(link => (
            <button key={link.href} onClick={() => scrollTo(link.href)} style={{
              display: 'block',
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.8)',
              textDecoration: 'none',
              lineHeight: 2.2,
              cursor: 'pointer',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.95rem',
              padding: 0,
              transition: 'var(--transition)'
            }} className="footer-link-hover">
              {link.label}
            </button>
          ))}
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: 'var(--accent)' }}>Contact Info</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaMapMarkerAlt /> Thaha Municipality, Makwanpur, Nepal
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaPhone /> +977 981-3302140
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaEnvelope /> info@chitlangbanda.com
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaClock /> Open 24/7 for tourists
          </p>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: 'var(--accent)' }}>Emergency Contacts</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaAmbulance /> Police: 100
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaHospital /> Hospital: 102
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaPhone /> Tourist Police: 1144
          </p>
          <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 2.2, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaHelicopter /> Heli Rescue: +977-1-4435974
          </p>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: '3rem',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.6)'
      }}>
        <p> 2026 Chitlang Banda | Routine of Nepal Banda | Designed with love for Nepal Tourism</p>
      </div>
    </footer>
  );
}
