import React from 'react';

export default function BioHeader() {
  return (
    <header style={{ textAlign: 'center', margin: '32px 0' }}>
      <h1 className="display-name" style={{ fontSize: '2rem', fontWeight: 700, margin: 0 }}>你的名字</h1>
      <p className="tagline" style={{ color: 'var(--color-gray-600)', marginTop: 8 }}>一句简短的自我介绍</p>
    </header>
  );
}
