import { openWhatsApp } from '../../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <button
      onClick={() => openWhatsApp('Halo Lumé! 💖 Aku mau tanya-tanya tentang produknya dong 🎀')}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9998,
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: '#25D366',
        color: '#fff',
        border: 'none',
        boxShadow: '0 4px 16px rgba(37,211,102,.4)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '28px',
        transition: 'all .3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)';
        e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,.4)';
      }}
      title="Chat via WhatsApp"
    >
      💬
    </button>
  );
}