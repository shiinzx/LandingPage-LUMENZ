const FEATURES = [
  { ico: '💗', t: '100% Handmade', d: 'Dibuat dengan cinta' },
  { ico: '🎁', t: 'Free Gift Packaging', d: 'Dikemas cantik' },
  { ico: '🚚', t: 'Fast Delivery', d: 'Cepat & terpercaya' },
  { ico: '🔒', t: 'Secure Payment', d: 'Aman & terjamin' },
];

export default function FeatureBar() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
        gap: '16px',
        background: '#fff',
        borderRadius: '20px',
        padding: '20px 24px',
        margin: '-30px auto 50px',
        maxWidth: '860px',
        boxShadow: '0 8px 32px rgba(255,107,148,.1)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {FEATURES.map((f) => (
        <div key={f.t} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'var(--p1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              flexShrink: 0,
            }}
          >
            {f.ico}
          </div>
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--tx)', marginBottom: '2px' }}>{f.t}</h4>
            <p style={{ fontSize: '10px', color: 'var(--tl)' }}>{f.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}