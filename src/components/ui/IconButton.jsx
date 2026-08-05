export default function IconButton({ children, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        border: '1.5px solid var(--p2)',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all .3s',
        fontSize: '16px',
        position: 'relative',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--p1)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
    >
      {children}
      {badge && (
        <span
          style={{
            position: 'absolute',
            top: '-3px',
            right: '-3px',
            background: 'var(--p6)',
            color: '#fff',
            fontSize: '9px',
            fontWeight: 700,
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}