import { REVIEWS } from '../../data/reviews';

const IG_ITEMS = [
  '/images/ig_1.jpg', '/images/ig_2.jpg', '/images/ig_3.jpg',
  '/images/ig_4.png', '/images/ig_5.png', '/images/ig_6.png',
];

export default function ReviewInstagram() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '30px', marginBottom: '50px' }}>
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--p6)', marginBottom: '16px' }}>Love Our Girls 💖</h3>
        <div
          style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #fff0f5',
            position: 'relative',
          }}
        >
          <span style={{ position: 'absolute', top: '6px', right: '16px', fontFamily: 'var(--font-display)', fontSize: '50px', color: 'var(--p1)', lineHeight: 1 }}>"</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#ffc9d8,#ff6b94)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 700,
                fontSize: '16px',
              }}
            >
              {REVIEWS[0].initial}
            </div>
            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700 }}>{REVIEWS[0].name}</h4>
              <span style={{ color: '#ffc107', fontSize: '11px' }}>★★★★★</span>
            </div>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--tl)', lineHeight: 1.7 }}>{REVIEWS[0].text}</p>
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--p6)' }}>On Instagram 📷</h3>
          <span style={{ color: 'var(--p6)', fontSize: '12px', fontWeight: 700 }}>@lume.beads</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
          {IG_ITEMS.map((src, i) => (
            <div
              key={i}
              style={{
                aspectRatio: '1',
                borderRadius: '14px',
                cursor: 'pointer',
                transition: 'all .4s',
                border: '2px solid #fff',
                boxShadow: '0 4px 12px rgba(0,0,0,.06)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(el) => {
                el.currentTarget.style.transform = 'scale(1.05) rotate(2deg)';
                el.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,148,.25)';
                el.currentTarget.style.zIndex = 2;
                el.currentTarget.querySelector('.ig-overlay').style.opacity = 1;
              }}
              onMouseLeave={(el) => {
                el.currentTarget.style.transform = 'none';
                el.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,.06)';
                el.currentTarget.style.zIndex = 0;
                el.currentTarget.querySelector('.ig-overlay').style.opacity = 0;
              }}
            >
              <img src={src} alt={`Instagram post ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div
                className="ig-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(255,61,115,.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity .3s',
                  color: '#fff',
                  fontSize: '16px',
                }}
              >
                ❤️
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}