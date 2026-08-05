export default function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '36px' }}>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '30px',
          color: 'var(--p6)',
          marginBottom: '6px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span style={{ color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite' }}>✦</span>
        {title}
        <span style={{ color: 'var(--gd)', animation: 'sparkle 2.5s ease-in-out infinite .5s' }}>✦</span>
      </h2>
      <p style={{ color: 'var(--tl)', fontSize: '14px' }}>{subtitle}</p>
    </div>
  );
}