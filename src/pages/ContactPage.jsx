import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactPage() {
  const formRef = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
      time: new Date().toLocaleString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short',
        day: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
    };

    try {
      await emailjs.send(
        'service_acep46f',     
        'template_yecki1k',    
        templateParams,
        'k4XXXikwKbASg23KP'      
      );
      setSubmitted(true);
      e.target.reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      alert('Failed to send. Please email directly: luitel.nawaraj12300@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  const infoCards = [
    { emoji: '📍', title: 'Address', text: 'Thaha Municipality, Makwanpur, Nepal' },
    { emoji: '📞', title: 'Phone', text: '+977 981-5369883' },
    { emoji: '✉️', title: 'Email', text: 'luitel.nawaraj12300@gmail.com' },
    { emoji: '🕐', title: 'Hours', text: 'Open 24/7 for tourists' },
  ];

  return (
    <div style={{ paddingTop: 80 }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>
        <div className="section-header">
          <h2>Plan Your Visit</h2>
          <div className="divider" />
          <p>Get in touch for bookings and inquiries</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: 1000, margin: '0 auto' }}>
          <div>
            {infoCards.map((c, i) => (
              <div key={i} className="card" style={{ padding: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 45, height: 45, background: '#2d5a3d', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.1rem', flexShrink: 0 }}>
                  {c.emoji}
                </div>
                <div>
                  <h4 style={{ margin: 0, color: '#1a1a2e', fontSize: '0.95rem' }}>{c.title}</h4>
                  <p style={{ margin: '0.15rem 0 0', color: '#666', fontSize: '0.85rem' }}>{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#2d5a3d', fontWeight: 600 }}>
                ✅ Thank you! We will contact you soon.
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500, fontSize: '0.85rem' }}>Name</label>
                  <input type="text" name="name" placeholder="Your name" required />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500, fontSize: '0.85rem' }}>Email</label>
                  <input type="email" name="email" placeholder="your@email.com" required />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500, fontSize: '0.85rem' }}>Message</label>
                  <textarea name="message" rows={4} placeholder="Tell us about your travel plans..." required />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}>
                  {loading ? '⏳ Sending...' : '📨 Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
