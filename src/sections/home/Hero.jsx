import { Link } from 'react-router-dom';
import PillButton from '../../components/ui/PillButton';

export default function Hero() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: '40px',
        alignItems: 'center',
        minHeight: '70vh',
        padding: '40px 20px',
      }}
    >
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', top: '-10px', left: '5%', color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite', fontSize: '14px' }}>✦</span>
        <span style={{ position: 'absolute', top: '30px', right: '15%', color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite .6s', fontSize: '14px' }}>✧</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,5vw,44px)', fontWeight: 600, lineHeight: 1.1, color: 'var(--p6)', marginBottom: '16px' }}>
          little things,
          <br />
          <em style={{ color: 'var(--p5)' }}>made with love</em>
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--tl)', lineHeight: 1.7, marginBottom: '24px', maxWidth: '380px' }}>
          Gelang, cincin, dan kalung manik-manik handmade yang membuatmu semakin berkilau setiap hari.
        </p>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <Link to="/shop">
            <PillButton primary>Shop Now →</PillButton>
          </Link>
          <Link to="/custom">
            <PillButton>Custom Jewelry 🎀</PillButton>
          </Link>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex' }}>
            {['A', 'S', 'M'].map((l, i) => (
              <div
                key={l}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg,${['#ffc9d8', '#ff9eb8', '#ff6b94'][i]},${['#ff9eb8', '#ff6b94', '#ff3d73'][i]})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  border: '2px solid #fff',
                  marginLeft: i > 0 ? '-8px' : '0',
                }}
              >
                {l}
              </div>
            ))}
          </div>
          <span style={{ fontSize: '12px', color: 'var(--tl)' }}>
            <strong>5000+</strong> girls shine with Lumé ✨
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div
          style={{
            width: 'clamp(260px,30vw,360px)',
            height: 'clamp(260px,30vw,360px)',
            borderRadius: '60% 40% 50% 50%/50% 60% 40% 50%',
            boxShadow: '0 20px 60px rgba(255,107,148,.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <img src="/images/hero_jewelry.png" alt="Lumé Jewelry Collection" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#fff',
              padding: '8px',
              borderRadius: '50%',
              width: '80px',
              height: '80px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(0,0,0,.08)',
              fontSize: '9px',
              textAlign: 'center',
              color: 'var(--p6)',
              fontWeight: 600,
              border: '2px solid #fff0f5',
              animation: 'float 3s ease-in-out infinite',
              zIndex: 2,
            }}
          >
            <span style={{ fontSize: '18px' }}>💝</span>
            <span style={{ fontSize: '8px' }}>
              HANDMADE
              <br />
              with LOVE
            </span>
          </div>
        </div>
        <span style={{ position: 'absolute', bottom: '40px', left: '-10px', color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite 1s', fontSize: '14px' }}>✦</span>
        <span style={{ position: 'absolute', top: '20px', right: '0', color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite 1.4s', fontSize: '14px' }}>✧</span>
      </div>
    </div>
  );
}