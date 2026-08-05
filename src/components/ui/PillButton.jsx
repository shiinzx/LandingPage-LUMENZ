export default function PillButton({ children, primary = false, onClick, style = {} }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '10px 22px',
        borderRadius: '50px',
        border: 'none',
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all .3s',
        background: primary ? 'linear-gradient(135deg,#ff6b94,#ff3d73)' : '#fff',
        color: primary ? '#fff' : '#ff3d73',
        border: primary ? 'none' : '2px solid #ffe4ec',
        boxShadow: primary ? '0 4px 16px rgba(255,61,115,.3)' : 'none',
        ...style,
      }}
    >
      {children}
    </button>
  );
}