import React from 'react';

const timeline = [
  { year: '2023', title: '公司/学校', desc: '职位/经历简述' },
  { year: '2021', title: '公司/学校', desc: '职位/经历简述' },
];
export default function ResumeTimeline() {
  return (
    <section style={{ maxWidth: 600, margin: '40px auto' }}>
      <ul className="timeline" style={{ padding: 0, margin: 0, listStyle: 'none' }}>
        {timeline.map((item, i) => (
          <li key={i} className="timeline-item" style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 32 }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'var(--color-gray-300)', marginRight: 16, marginTop: 4 }} />
            <div>
              <div style={{ fontWeight: 600 }}>{item.year} · {item.title}</div>
              <div style={{ color: 'var(--color-gray-600)', fontSize: 14 }}>{item.desc}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
