import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

export default function CategoryGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '16px', marginBottom: '50px' }}>
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          to="/shop"
          style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '16px',
            textAlign: 'center',
            border: '1px solid #fff0f5',
            transition: 'all .4s',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            textDecoration: 'none',
            color: 'inherit',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(255,107,148,.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div
            style={{
              width: '100%',
              height: '120px',
              background: 'linear-gradient(135deg,#fff0f5,#f8e1e7)',
              borderRadius: '12px',
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              position: 'relative',
            }}
          >
            <span style={{ position: 'absolute', top: '6px', right: '6px', fontSize: '14px', opacity: 0.5, zIndex: 2 }}>🎀</span>
            {c.image ? (
              <img 
                src={c.image} 
                alt={c.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px', position: 'absolute', top: 0, left: 0 }} 
              />
            ) : (
              c.icon
            )}
          </div>
          <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '6px' }}>{c.name}</h3>
          <span style={{ color: 'var(--p6)', fontSize: '11px', fontWeight: 700 }}>Shop Now →</span>
        </Link>
      ))}
    </div>
  );
}