import { useCart } from '../hooks/useCart';
import { openWhatsApp, formatCartMessage } from '../utils/whatsapp';
import PillButton from '../components/ui/PillButton';
import SectionTitle from '../components/ui/SectionTitle';

export default function CartPage() {
  const { items, updateQty, subtotal, shipping, discount, total } = useCart();

  const handleCheckout = () => {
    openWhatsApp(formatCartMessage(items, total));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="Shopping Cart" subtitle="Review pesananmu sebelum checkout" />
      <div>
        {items.map((i) => (
          <div
            key={i.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '16px',
              background: '#fff',
              borderRadius: '14px',
              marginBottom: '12px',
              border: '1px solid #fff0f5',
              transition: 'all .3s',
              flexWrap: 'wrap',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 16px rgba(255,107,148,.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg,#fff0f5,#f8e1e7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                flexShrink: 0,
              }}
            >
              {i.icon}
            </div>
            <div style={{ flex: 1, minWidth: '140px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '2px' }}>{i.name}</h4>
              <p style={{ fontSize: '12px', color: 'var(--tl)' }}>{i.desc}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--p1)', borderRadius: '50px', padding: '3px' }}>
              <button
                onClick={() => updateQty(i.id, -1)}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  border: 'none',
                  background: '#fff',
                  color: 'var(--p6)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                −
              </button>
              <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center', fontSize: '13px' }}>{i.qty}</span>
              <button
                onClick={() => updateQty(i.id, 1)}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  border: 'none',
                  background: '#fff',
                  color: 'var(--p6)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                +
              </button>
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--p6)', minWidth: '90px', textAlign: 'right' }}>
              Rp {(i.price * i.qty).toLocaleString('id-ID')}
            </div>
          </div>
        ))}

        <div style={{ background: '#fff', borderRadius: '18px', padding: '24px', border: '1px solid #fff0f5', marginTop: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--p1)', fontSize: '14px' }}>
            <span>Subtotal</span>
            <span>Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--p1)', fontSize: '14px' }}>
            <span>Shipping</span>
            <span>Rp {shipping.toLocaleString('id-ID')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--p1)', fontSize: '14px' }}>
            <span>Discount</span>
            <span style={{ color: 'var(--p5)' }}>-Rp {discount.toLocaleString('id-ID')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', border: 'none', fontSize: '17px', fontWeight: 700, color: 'var(--p6)' }}>
            <span>Total</span>
            <span>Rp {total.toLocaleString('id-ID')}</span>
          </div>
          <PillButton primary onClick={handleCheckout} style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }}>
            💬 Checkout via WhatsApp
          </PillButton>
        </div>
      </div>
    </div>
  );
}