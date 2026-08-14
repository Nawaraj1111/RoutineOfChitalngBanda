import { useState, useEffect, useRef } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem 5rem' }}>
      <div ref={headerRef} className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--primary)' }}>
          Plan Your Visit
        </h2>
        <div style={{ width: 60, height: 4, background: 'var(--accent)', margin: '1rem auto', borderRadius: 2 }} />
        <p style={{ color: '#666', fontSize: '1.1rem' }}>Get in touch for bookings and inquiries</p>
      </div>

      <div className="animate-on-scroll" style={{
        background: 'var(--white)',
        borderRadius: 20,
        padding: '3rem 2rem',
        boxShadow: 'var(--shadow)',
        maxWidth: 800,
        margin: '0 auto'
      }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--primary)', fontWeight: 600 }}>
            Thank you! We will contact you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                <input type="text" placeholder="Your name" required style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: 8,
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '1rem'
                }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                <input type="email" placeholder="your@email.com" required style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: 8,
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: '1rem'
                }} />
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
              <textarea rows={4} placeholder="Tell us about your travel plans..." required style={{
                width: '100%',
                padding: '0.8rem',
                border: '1px solid #ddd',
                borderRadius: 8,
                fontFamily: "'Poppins', sans-serif",
                fontSize: '1rem',
                resize: 'vertical'
              }} />
            </div>
            <button type="submit" style={{
              width: '100%',
              padding: '1rem',
              borderRadius: 50,
              border: 'none',
              background: 'var(--accent)',
              color: 'var(--white)',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'var(--transition)'
            }} className="btn-hover">
              <FaPaperPlane /> Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
