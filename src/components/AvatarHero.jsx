import React from 'react';

export default function AvatarHero() {
  return (
    <section style={{ background: 'var(--color-gray-100)', padding: '48px 0', textAlign: 'center' }}>
      <div style={{
        width: 120,
        height: 120,
        borderRadius: '50%',
        background: 'var(--color-gray-300)',
        margin: '0 auto',
      }} className="avatar-img" />
    </section>
  );
}
