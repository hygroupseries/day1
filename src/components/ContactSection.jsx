import React from 'react';

export default function ContactSection() {
  return (
    <section style={{ textAlign: 'center', margin: '48px 0' }}>
      <form className="contact-form" style={{ display: 'inline-flex', gap: 12 }}>
        <input type="email" placeholder="你的邮箱" style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid var(--color-gray-300)' }} />
        <button type="submit" style={{ padding: '8px 24px', borderRadius: 6, background: 'var(--color-primary)', color: '#fff', border: 'none', fontWeight: 600 }}>联系我</button>
      </form>
    </section>
  );
}
