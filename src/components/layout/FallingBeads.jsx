import { useFallingBeads } from '../../hooks/useFallingBeads';

export default function FallingBeads() {
  const beads = useFallingBeads();

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
        overflow: 'hidden',
      }}
    >
      {beads.map((b) => (
        <div
          key={b.id}
          style={{
            position: 'absolute',
            width: b.size,
            height: b.size,
            borderRadius: '50%',
            background: b.color,
            left: `${b.left}%`,
            top: '-20px',
            animation: `fall ${b.duration}s linear forwards`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
}