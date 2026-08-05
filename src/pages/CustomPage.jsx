import { useState } from 'react';
import { openWhatsApp, formatCustomMessage } from '../utils/whatsapp';
import SectionTitle from '../components/ui/SectionTitle';
import PillButton from '../components/ui/PillButton';

const BEAD_COLORS = ['#ffc9d8', '#ff9eb8', '#ff6b94', '#ff3d73', '#f8bbd0', '#e1bee7', '#c5cae9', '#fff9c4'];
const TYPES = ['📿', '💍', '📿', '📱'];
const CHARMS = ['💖', '🎀', '🌸', '⭐', '🦋', '🌙'];
const COLOR_NAMES = {
  '#ffc9d8': 'Pink Soft', '#ff9eb8': 'Pink Medium', '#ff6b94': 'Pink Bold',
  '#ff3d73': 'Hot Pink', '#f8bbd0': 'Pastel Pink', '#e1bee7': 'Lavender',
  '#c5cae9': 'Baby Blue', '#fff9c4': 'Lemon'
};

export default function CustomPage() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState('📿');
  const [color, setColor] = useState('#ffc9d8');
  const [charm, setCharm] = useState('💖');

  const handleOrder = () => {
    openWhatsApp(formatCustomMessage(type, COLOR_NAMES[color] || color, charm));
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Custom Jewelry Builder" subtitle="Buat perhiasan impianmu sendiri" />
      <div style={{ background: '#fff', borderRadius: '20px', padding: '30px', boxShadow: '0 8px 32px rgba(255,107,148,.1)', border: '1px solid #fff0f5' }}>
        {/* Steps */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '30px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '20px', left: '15%', right: '15%', height: '2px', background: 'var(--p2)', zIndex: 0 }}></div>
          {['Jenis', 'Warna', 'Charm', 'Review'].map((s, i) => (
            <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', position: 'relative', zIndex: 1, cursor: 'pointer' }} onClick={() => setStep(i + 1)}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: step === i + 1 ? 'linear-gradient(135deg,#ff6b94,#ff3d73)' : '#fff',
                  border: `2px solid ${step === i + 1 ? '#ff3d73' : '#ffe4ec'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: step === i + 1 ? '#fff' : 'var(--p4)',
                  transition: 'all .3s',
                  fontSize: '14px',
                }}
              >
                {i + 1}
              </div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: step === i + 1 ? 'var(--p6)' : 'var(--tl)' }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '30px', alignItems: 'center' }}>
          <div
            style={{
              background: 'linear-gradient(135deg,#fff0f5,#f8e1e7)',
              borderRadius: '16px',
              height: '260px',
              position: 'relative',
              border: '2px dashed #ffe4ec',
              overflow: 'hidden',
            }}
          >
            <img src="/images/custom_preview.jpg" alt="Custom jewelry preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', width: '60px', height: '60px', borderRadius: '50%', background: color, boxShadow: '0 4px 16px rgba(0,0,0,.1)', border: '3px solid #fff', zIndex: 2 }}></div>
            <span style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '40px', zIndex: 2, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.2))' }}>{charm}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>1. Pilih Jenis Perhiasan</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '10px',
                      background: type === t ? 'var(--p2)' : 'var(--p1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                      cursor: 'pointer',
                      border: `2px solid ${type === t ? 'var(--p6)' : 'transparent'}`,
                      transition: 'all .3s',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>2. Pilih Warna Manik</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {BEAD_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: c,
                      cursor: 'pointer',
                      border: `3px solid ${color === c ? 'var(--p6)' : 'transparent'}`,
                      transition: 'all .3s',
                      boxShadow: color === c ? '0 0 0 3px var(--p1)' : 'none',
                    }}
                  ></button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>3. Pilih Charm</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {CHARMS.map((ch) => (
                  <button
                    key={ch}
                    onClick={() => setCharm(ch)}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '10px',
                      background: charm === ch ? 'var(--p2)' : 'var(--p1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                      cursor: 'pointer',
                      border: `2px solid ${charm === ch ? 'var(--p6)' : 'transparent'}`,
                      transition: 'all .3s',
                    }}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <PillButton primary onClick={handleOrder} style={{ marginTop: '8px' }}>
              💬 Order Custom via WhatsApp — Rp 45.000
            </PillButton>
          </div>
        </div>
      </div>
    </div>
  );
}