const features = [
  { emoji: '📜', title: 'Ancient Heritage', desc: 'Over 300 years of Newari history with Lichchavi-era stone inscriptions and Ashoka Chaitya dating back 2,000+ years.' },
  { emoji: '🌿', title: 'Organic Living', desc: "Nepal's first Organic Tourism Zone. Home to 1,000+ pear trees and the country's first goat cheese factory." },
  { emoji: '🤝', title: 'Cultural Immersion', desc: 'Experience authentic Newari hospitality through 35+ registered homestays offering traditional meals and cultural shows.' },
  { emoji: '🗺️', title: 'Strategic Location', desc: 'Just 22km from Kathmandu at 2,200m altitude. Gateway to Chandragiri Hills and Indrasarovar Lake.' },
  { emoji: '📸', title: 'Natural Beauty', desc: '160+ flora species, panoramic Himalayan views, terraced hillsides, and Nepal largest man-made lake.' },
  { emoji: '⛰️', title: 'Adventure Hub', desc: 'Cable car rides, trout fishing, heritage walks, pear picking, and scenic hiking trails for all skill levels.' }
];

const quickFacts = [
  { value: '2,200m', label: 'Altitude' },
  { value: '300+', label: 'Years of History' },
  { value: '160+', label: 'Flora Species' },
  { value: '35+', label: 'Homestays' },
  { value: '22km', label: 'From Kathmandu' },
  { value: '1,000+', label: 'Pear Trees' }
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 80 }}>
      {/* Banner */}
      <div style={{ background: 'linear-gradient(135deg, #2d5a3d, #4a7c59)', color: 'white', padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>
          About Chitlang Banda
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: 600, margin: '0 auto' }}>
          Discover the story of Nepal's hidden gem — where ancient history meets organic living
        </p>
      </div>

      <div className="container" style={{ padding: '4rem 2rem' }}>
        {/* Story */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginBottom: '4rem' }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#2d5a3d', fontSize: '1.7rem', marginBottom: '1rem' }}>
              The Ancient Village
            </h2>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: '1rem' }}>
              Chitlang, derived from the Newari words "Chaittya Lhown" (stone chaitya), is one of Nepal's oldest settlements.
              The village is home to the historic Ashoka Chaitya, believed to have been erected by Emperor Ashoka over 2,000 years ago.
            </p>
            <p style={{ color: '#555', lineHeight: 1.8 }}>
              Nestled in the Mahabharat range at 2,200 meters, this ancient Newari village has preserved its culture,
              architecture, and traditions for over three centuries.
            </p>
          </div>
          <div style={{ height: 280, borderRadius: 20, overflow: 'hidden', background: 'url(https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800) center/cover' }} />
        </div>

        {/* Features */}
        <div className="section-header">
          <h2>Why Visit Chitlang?</h2>
          <div className="divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ padding: '2rem' }}>
              <div style={{ width: 50, height: 50, background: '#2d5a3d', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.3rem', marginBottom: '1rem' }}>
                {f.emoji}
              </div>
              <h3 style={{ color: '#1a1a2e', marginBottom: '0.5rem', fontSize: '1.05rem' }}>{f.title}</h3>
              <p style={{ color: '#666', fontSize: '0.85rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Quick Facts */}
        <div style={{ background: '#1a1a2e', color: 'white', borderRadius: 20, padding: '3rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#d4a574', marginBottom: '2rem' }}>Quick Facts</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '2rem' }}>
            {quickFacts.map((s, i) => (
              <div key={i}>
                <h3 style={{ fontSize: '1.7rem', color: '#d4a574', fontFamily: "'Playfair Display', serif", margin: 0 }}>{s.value}</h3>
                <p style={{ fontSize: '0.85rem', opacity: 0.8, marginTop: '0.3rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
