import SectionTitle from '../components/ui/SectionTitle';

const PACKAGING = [
  { ico: '📦', t: 'Pink Satin Pouch', d: 'Setiap perhiasan dikemas dalam pouch satin pink yang reusable dan elegan' },
  { ico: '💌', t: 'Handwritten Thank You Card', d: 'Kartu ucapan tulisan tangan dengan pesan manis khusus untukmu' },
  { ico: '🎀', t: 'Ribbon & Dried Flowers', d: 'Dihias pita satin dan bunga kering untuk kesan istimewa' },
  { ico: '✨', t: 'Free Sticker & Polaroid', d: 'Dapatkan stiker lucu dan polaroid eksklusif di setiap pembelian' },
  { ico: '🛡️', t: 'Bubble Wrap Protection', d: 'Dilindungi bubble wrap tebal agar perhiasan sampai dalam kondisi sempurna' },
];

export default function PackagingPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Packaging Experience" subtitle="Setiap pesanan adalah hadiah untukmu" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '30px', alignItems: 'center' }}>
        <div
          style={{
            borderRadius: '20px',
            height: '340px',
            position: 'relative',
            border: '2px solid #ffe4ec',
            overflow: 'hidden',
          }}
        >
          <img src="/images/packaging.jpg" alt="Lumé packaging" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {PACKAGING.map((p) => (
            <div
              key={p.t}
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
                padding: '16px',
                background: '#fff',
                borderRadius: '14px',
                border: '1px solid #fff0f5',
                transition: 'all .3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(6px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(255,107,148,.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'var(--p1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0,
                }}
              >
                {p.ico}
              </div>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '2px' }}>{p.t}</h4>
                <p style={{ fontSize: '12px', color: 'var(--tl)', lineHeight: 1.6 }}>{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}