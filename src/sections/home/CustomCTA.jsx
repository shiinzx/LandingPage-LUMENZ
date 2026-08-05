import { Link } from 'react-router-dom';
import PillButton from '../../components/ui/PillButton';

const STEPS = ['Pilih Jenis', 'Pilih Warna', 'Pilih Charm', 'Jadilah Milkku'];

export default function CustomCTA() {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 8px 32px rgba(255,107,148,.1)',
        border: '1px solid #fff0f5',
        marginBottom: '50px',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '30px', alignItems: 'center' }}>
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--p5)', marginBottom: '6px', fontSize: '14px' }}>special for you</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,3vw,28px)', color: 'var(--p6)', marginBottom: '12px' }}>
            Custom Your
            <br />
            Own Jewelry ✨
          </h2>
          <p style={{ color: 'var(--tl)', lineHeight: 1.7, marginBottom: '20px', fontSize: '14px' }}>
            Pilih warna, jenis manik-manik, dan charm favoritmu untuk membuat perhiasan yang benar-benar kamu.
          </p>
          <Link to="/custom">
            <PillButton primary>Create Yours Now 🎀</PillButton>
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '100%', height: '160px', borderRadius: '14px', overflow: 'hidden', border: '2px solid #ffe4ec' }}>
            <img src="/images/custom_preview.jpg" alt="Custom jewelry" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    background: `linear-gradient(135deg,${['#ffe4ec', '#ffc9d8', '#ff9eb8', '#ff6b94'][i]},${['#ffc9d8', '#ff9eb8', '#ff6b94', '#ff3d73'][i]})`,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    margin: '0 auto 6px',
                    border: '3px solid #fff',
                    boxShadow: '0 4px 16px rgba(255,107,148,.2)',
                  }}
                >
                  {['1️⃣', '2️⃣', '3️⃣', '4️⃣'][i]}
                </div>
                <p style={{ fontSize: '10px', fontWeight: 700 }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}