import { REVIEWS } from '../data/reviews';
import SectionTitle from '../components/ui/SectionTitle';

export default function ReviewsPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Customer Reviews" subtitle="Apa kata Lumé Girls tentang kami" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '20px' }}>
        {REVIEWS.map((r, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid #fff0f5',
              position: 'relative',
              transition: 'all .3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,107,148,.12)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'none';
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
                {r.initial}
              </div>
              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 700 }}>{r.name}</h4>
                <span style={{ color: '#ffc107', fontSize: '11px' }}>★★★★★</span>
              </div>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--tl)', lineHeight: 1.7 }}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}