import React from 'react';

const socials = [
  { name: 'GitHub', url: '#' },
  { name: 'X', url: '#' },
  { name: 'LinkedIn', url: '#' },
];
export default function SocialStrip() {
  return (
    <nav style={{ textAlign: 'center', margin: '24px 0' }}>
      <ul className="social-icons" style={{ display: 'inline-flex', gap: 24, listStyle: 'none', padding: 0, margin: 0 }}>
        {socials.map(s => (
          <li key={s.name}>
            <a href={s.url} aria-label={s.name} style={{ display: 'inline-block', width: 32, height: 32, borderRadius: '50%', background: 'var(--color-gray-200)' }} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
