import { useState } from 'react';
import { hotels } from '../data/data';

export default function HotelsPage() {
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');

  const filtered = hotels.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = priceFilter === 'all' || h.type === priceFilter;
    return matchSearch && matchPrice;
  });

  const badge = (type) => type === 'budget' ? 'Budget' : type === 'mid' ? 'Mid-Range' : 'Luxury';

  return (
    <div style={{ paddingTop: 80 }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>
        <div className="section-header">
          <h2>Best Hotels in Chitlang</h2>
          <div className="divider" />
          <p>Find your perfect stay from budget homestays to luxury resorts</p>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #2d5a3d, #4a7c59)', borderRadius: 20, padding: '2.5rem 2rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-50%', right: '-20%', width: 500, height: 500, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <div style={{ flex: 1, minWidth: 250 }}>
              <input type="text" placeholder="🔍 Search hotels by name..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '1rem' }} />
            </div>
            <div style={{ flex: 1, minWidth: 250 }}>
              <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)}>
                <option value="all">🔽 All Prices</option>
                <option value="budget">💰 Budget (Under NPR 2,000)</option>
                <option value="mid">💰💰 Mid-Range (NPR 2,000-5,000)</option>
                <option value="luxury">💰💰💰 Luxury (Above NPR 5,000)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
            {filtered.map(h => (
              <div key={h.id} className="card" style={{ color: '#1a1a2e' }}>
                <div style={{ height: 180, background: h.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', position: 'relative' }}>
                  {h.emoji}
                  <span style={{ position: 'absolute', top: '0.8rem', right: '0.8rem', background: '#d4a574', color: 'white', padding: '0.2rem 0.7rem', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>{badge(h.type)}</span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ color: '#ffc107', fontSize: '0.9rem', marginBottom: '0.3rem' }}>{'★'.repeat(h.rating)}</div>
                  <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.4rem', color: '#2d5a3d' }}>{h.name}</h3>
                  <p style={{ color: '#666', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{h.desc}</p>
                  <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '0.5rem' }}>📞 {h.phone}</p>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    {h.features.map((f, i) => <span key={i} style={{ background: '#f0f0f0', padding: '0.15rem 0.5rem', borderRadius: 8, fontSize: '0.7rem' }}>{f}</span>)}
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2d5a3d' }}>
                    NPR {h.price.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: '#888' }}>per night</span>
                  </div>
                  <button onClick={() => alert(`Call ${h.phone} to book ${h.name}`)} className="btn btn-primary" style={{ width: '100%', marginTop: '0.8rem', padding: '0.6rem', fontSize: '0.85rem', justifyContent: 'center' }}>
                    📅 Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
