import { useState } from 'react';
import { FAQS } from '../data/faqs';
import SectionTitle from '../components/ui/SectionTitle';

export default function FAQPage() {
  const [open, setOpen] = useState(null);

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Frequently Asked" subtitle="Pertanyaan yang sering ditanyakan" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {FAQS.map((f, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              borderRadius: '14px',
              border: '1px solid #fff0f5',
              overflow: 'hidden',
              transition: 'all .3s',
            }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: '100%',
                padding: '16px 20px',
                border: 'none',
                background: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--tx)',
                textAlign: 'left',
              }}
            >
              {f.q}
              <span
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: open === i ? 'var(--p6)' : 'var(--p1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all .3s',
                  flexShrink: 0,
                  marginLeft: '10px',
                  fontSize: '12px',
                  color: open === i ? '#fff' : 'inherit',
                  transform: open === i ? 'rotate(180deg)' : 'none',
                }}
              >
                ▼
              </span>
            </button>
            <div
              style={{
                maxHeight: open === i ? '180px' : '0',
                overflow: 'hidden',
                transition: 'max-height .4s ease, padding .4s ease',
                padding: open === i ? '0 20px 16px' : '0 20px',
              }}
            >
              <p style={{ fontSize: '13px', color: 'var(--tl)', lineHeight: 1.7 }}>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}