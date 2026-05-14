export default function ProgressBar({ stage, total = 4 }) {
  return (
    <div style={{
      position: 'absolute', right: '2.2rem', top: '50%',
      transform: 'translateY(-50%)', zIndex: 20,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: '0.6rem',
      pointerEvents: 'none',
    }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          style={{
            width: '1px',
            height: i === stage ? '2.2rem' : '0.7rem',
            background: i === stage ? 'rgba(255,155,170,0.9)' : 'rgba(255,255,255,0.18)',
            transition: 'all 0.5s ease',
          }}
        />
      ))}
    </div>
  );
}
