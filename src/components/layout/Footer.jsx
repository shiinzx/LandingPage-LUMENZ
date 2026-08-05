import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(135deg,var(--p1),var(--ro))',
        borderRadius: '28px 28px 0 0',
        padding: '50px 30px 24px',
        marginTop: '60px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--p6)', marginBottom: '10px' }}>LUMÉ</h3>
          <p style={{ fontSize: '12px', color: 'var(--tl)', lineHeight: 1.7, marginBottom: '12px' }}>
            Handmade jewelry yang dibuat untuk menemani setiap momen berhargamu. Dibuat dengan cinta, untukmu yang istimewa.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['📷', '🎵', '📌', '💬'].map((s, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all .3s',
                  border: '1px solid var(--p2)',
                }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', color: 'var(--tx)' }}>Shop</h4>
          <ul style={{ listStyle: 'none' }}>
            {['All Products', 'Bracelets', 'Rings', 'Necklaces', 'Phone Charms'].map((l) => (
              <li key={l} style={{ marginBottom: '8px' }}>
                <Link to="/shop" style={{ color: 'var(--tl)', textDecoration: 'none', fontSize: '12px' }}>
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', color: 'var(--tx)' }}>Customer Care</h4>
          <ul style={{ listStyle: 'none' }}>
            {['About Us', 'How to Order', 'Shipping & Delivery', 'Return & Refund', 'FAQ'].map((l) => (
              <li key={l} style={{ marginBottom: '8px' }}>
                <Link to={`/${l.toLowerCase().replace(/ /g, '-')}`} style={{ color: 'var(--tl)', textDecoration: 'none', fontSize: '12px' }}>
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', color: 'var(--tx)' }}>My Account</h4>
          <ul style={{ listStyle: 'none' }}>
            {['My Orders', 'Wishlist', 'Account Details', 'Logout'].map((l) => (
              <li key={l} style={{ marginBottom: '8px' }}>
                <Link to="/dashboard" style={{ color: 'var(--tl)', textDecoration: 'none', fontSize: '12px' }}>
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>Let's Stay Connected! 💌</h4>
          <p style={{ fontSize: '11px', color: 'var(--tl)', marginBottom: '12px' }}>Dapatkan info terbaru, promo, dan koleksi terbaru dari Lumé.</p>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '50px',
                border: '1px solid var(--p2)',
                background: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                outline: 'none',
              }}
            />
            <button
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                background: 'var(--p6)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '32px', paddingTop: '16px', borderTop: '1px solid var(--p2)', fontSize: '11px', color: 'var(--tl)' }}>
        © 2026 Lumé Beads & Handmade. All rights reserved. Made with 💖 in Indonesia
      </div>
    </footer>
  );
}