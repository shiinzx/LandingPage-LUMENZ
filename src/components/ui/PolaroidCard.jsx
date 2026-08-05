import { useState } from 'react';
import { openWhatsApp, formatProductMessage } from '../../utils/whatsapp';

export default function PolaroidCard({ product }) {
  const [liked, setLiked] = useState(false);

  const handleOrder = (e) => {
    e.stopPropagation();
    openWhatsApp(formatProductMessage(product));
  };

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '14px',
        padding: '10px 10px 16px',
        boxShadow: '0 4px 16px rgba(0,0,0,.06)',
        transition: 'all .4s',
        position: 'relative',
        border: '1px solid #fff0f5',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'rotate(-1.5deg) translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 14px 36px rgba(255,107,148,.18)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,.06)';
      }}
      onClick={handleOrder}
    >
      <div
        style={{
          width: '100%',
          height: '180px',
          background: 'linear-gradient(135deg,#ffeef2,#fce4ec)',
          borderRadius: '10px',
          marginBottom: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '52px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {product.badge && (
          <span
            style={{
              position: 'absolute',
              top: '6px',
              left: '6px',
              background: 'var(--p6)',
              color: '#fff',
              fontSize: '9px',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '50px',
              zIndex: 2,
            }}
          >
            {product.badge}
          </span>
        )}
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
          />
        ) : (
          <span>{product.icon}</span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          style={{
            position: 'absolute',
            top: '6px',
            right: '6px',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: '#fff',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,.1)',
            fontSize: '12px',
            transition: 'all .3s',
            zIndex: 2,
          }}
        >
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
      <h3 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '4px', padding: '0 4px' }}>
        {product.name}
      </h3>
      <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--p6)', padding: '0 4px', marginBottom: '4px' }}>
        Rp {product.price.toLocaleString('id-ID')}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '0 4px', fontSize: '11px', color: 'var(--tl)' }}>
        <span style={{ color: '#ffc107' }}>{'★'.repeat(product.rating)}{product.rating < 5 ? '☆' : ''}</span>
        ({product.reviews})
      </div>
      <button
        onClick={handleOrder}
        style={{
          width: '100%',
          marginTop: '10px',
          padding: '8px',
          borderRadius: '50px',
          border: 'none',
          background: 'linear-gradient(135deg,#ff6b94,#ff3d73)',
          color: '#fff',
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
        }}
      >
        💬 Order via WhatsApp
      </button>
    </div>
  );
}