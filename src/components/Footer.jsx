import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#1a1a2e', color: 'white', padding: '3rem 2rem 1rem', marginTop: '3rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem' }}>
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: '#d4a574' }}>⛰️ Chitlang Banda</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 1.8 }}>
            Discover the ancient Newari village nestled in the Mahabharat range. Experience authentic Nepali culture and natural beauty.
          </p>
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem' }}>
            <a href="https://www.facebook.com/profile.php?id=61592822871299" target="_blank" rel="noreferrer" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', transition: 'all 0.3s' }}>📘</a>
            <a href="#" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', transition: 'all 0.3s' }}>📸</a>
            <a href="#" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', transition: 'all 0.3s' }}>▶️</a>
          </div>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: '#d4a574' }}>Quick Links</h3>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>Home</Link>
          <Link to="/hotels" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>Hotels & Stays</Link>
          <Link to="/news" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>Latest News</Link>
          <Link to="/attractions" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>Attractions</Link>
          <Link to="/about" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>About Us</Link>
          <Link to="/contact" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', display: 'block', lineHeight: 2.2 }}>Contact Us</Link>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: '#d4a574' }}>Contact Info</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>📍 Thaha Municipality, Makwanpur</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>📞 +977 981-5369883</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>✉️ luitel.nawaraj12300@gmail.com</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>🕐 Open 24/7 for tourists</p>
        </div>

        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', color: '#d4a574' }}>Emergency</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>🚑 Police: 100</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>🏥 Hospital: 102</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>👮 Tourist Police: 1144</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', lineHeight: 2.2 }}>🚁 Heli Rescue: +977-1-4435974</p>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
        © 2026 Routine of Chitlang Banda News and Updates  | Designed for promoting Nepal Tourism
      </div>
    </footer>
  );
}
