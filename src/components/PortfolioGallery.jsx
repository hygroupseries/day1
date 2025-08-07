import React from 'react';

const projects = [
  { name: '作品名称', desc: '一句话描述' },
  { name: '作品名称', desc: '一句话描述' },
  { name: '作品名称', desc: '一句话描述' },
];
export default function PortfolioGallery() {
  return (
    <section style={{ maxWidth: 900, margin: '40px auto' }}>
      <div className="portfolio-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
        {projects.map((p, i) => (
          <div key={i} className="portfolio-card" style={{ background: 'var(--color-gray-100)', borderRadius: 12, padding: 24, minHeight: 160, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, background: 'var(--color-gray-300)', borderRadius: 8, marginBottom: 16 }} />
            <div style={{ fontWeight: 600 }}>{p.name}</div>
            <div style={{ color: 'var(--color-gray-600)', fontSize: 14 }}>{p.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
