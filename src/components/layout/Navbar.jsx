import { Link, useLocation } from 'react-router-dom';
import IconButton from '../ui/IconButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'shop', label: 'Shop', path: '/shop' },
  { id: 'bestseller', label: 'Best Seller', path: '/bestseller' },
  { id: 'custom', label: 'Custom', path: '/custom' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'reviews', label: 'Reviews', path: '/reviews' },
  { id: 'packaging', label: 'Packaging', path: '/packaging' },
  { id: 'faq', label: 'FAQ', path: '/faq' },
  { id: 'dashboard', label: 'Account', path: '/dashboard' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(254,249,246,.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--p2)',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
      }}
    >
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 600,
          color: 'var(--p6)',
          letterSpacing: '2px',
          textDecoration: 'none',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" style={{ flexShrink: 0 }}>
          <path d="M16 4s-8 8-8 14c0 4.4 3.6 8 8 8s8-3.6 8-8c0-6-8-14-8-14z" fill="#ff6b94" opacity="0.3" />
          <path d="M16 8s-4 5-4 9c0 2.8 1.8 5 4 5s4-2.2 4-5c0-4-4-9-4-9z" fill="#ff3d73" />
          <circle cx="16" cy="6" r="2" fill="#ff9eb8" />
        </svg>
        LUMÉ
      </Link>

      <ul style={{ display: 'flex', gap: '4px', listStyle: 'none', flexWrap: 'wrap' }}>
        {NAV_ITEMS.map((n) => (
          <li key={n.id}>
            <Link
              to={n.path}
              style={{
                background: location.pathname === n.path ? 'var(--p1)' : 'transparent',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '50px',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: 600,
                color: location.pathname === n.path ? 'var(--p6)' : 'var(--tl)',
                cursor: 'pointer',
                transition: 'all .3s',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              {n.label}
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <IconButton>🔍</IconButton>
        <IconButton>🤍</IconButton>
        <IconButton badge="3">
          <Link to="/cart" style={{ textDecoration: 'none' }}>🛒</Link>
        </IconButton>
        <IconButton>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>👤</Link>
        </IconButton>
      </div>
    </nav>
  );
}