import { useState } from 'react';
import { ORDERS } from '../data/orders';
import SectionTitle from '../components/ui/SectionTitle';

const MENU = ['📊 Dashboard', '📦 My Orders', '🤍 Wishlist', '🏠 Addresses', '⚙️ Settings', '🚪 Logout'];

export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState(0);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      <SectionTitle title="My Account" subtitle="Kelola pesanan dan profilmu" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px' }}>
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #fff0f5', height: 'fit-content' }}>
          <div style={{ textAlign: 'center', paddingBottom: '20px', borderBottom: '1px solid var(--p1)', marginBottom: '20px' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#ffc9d8,#ff3d73)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 10px',
                fontSize: '28px',
              }}
            >
              👤
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: 700 }}>Sarah Amanda</h3>
            <p style={{ fontSize: '11px', color: 'var(--tl)' }}>sarah@email.com</p>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {MENU.map((m, i) => (
              <li key={m}>
                <button
                  onClick={() => setActiveMenu(i)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    border: 'none',
                    background: activeMenu === i ? 'var(--p1)' : 'none',
                    borderRadius: '10px',
                    textAlign: 'left',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: activeMenu === i ? 'var(--p6)' : 'var(--tl)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all .3s',
                  }}
                >
                  {m}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', border: '1px solid #fff0f5' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(100px,1fr))', gap: '16px', marginBottom: '24px' }}>
            {[
              { n: '12', l: 'Total Orders' },
              { n: '5', l: 'In Wishlist' },
              { n: '3', l: 'Completed' },
            ].map((s) => (
              <div
                key={s.l}
                style={{
                  background: 'var(--p1)',
                  borderRadius: '14px',
                  padding: '20px',
                  textAlign: 'center',
                  border: '1px solid var(--p2)',
                }}
              >
                <h4 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--p6)', marginBottom: '2px' }}>{s.n}</h4>
                <p style={{ fontSize: '11px', color: 'var(--tl)', fontWeight: 600 }}>{s.l}</p>
              </div>
            ))}
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', color: 'var(--p6)', marginBottom: '16px' }}>Recent Orders</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ORDERS.map((o) => (
              <div
                key={o.id}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px', background: 'var(--p1)', borderRadius: '12px' }}
              >
                <span style={{ fontSize: '28px' }}>{o.icon}</span>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '13px' }}>{o.item}</h4>
                  <p style={{ fontSize: '11px', color: 'var(--tl)' }}>{o.id}</p>
                </div>
                <span
                  style={{
                    background: o.status === 'Shipped' ? 'var(--p5)' : 'var(--gd)',
                    color: '#fff',
                    padding: '4px 10px',
                    borderRadius: '50px',
                    fontSize: '10px',
                    fontWeight: 700,
                  }}
                >
                  {o.status}
                </span>
                <span style={{ fontWeight: 700, color: 'var(--p6)', fontSize: '13px' }}>{o.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}