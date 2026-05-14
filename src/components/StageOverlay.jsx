const serif = "'Playfair Display', serif";
const sans  = "'Inter', sans-serif";

const tick = {
  width: '1.8rem', height: '1px',
  background: 'rgba(255,150,170,0.65)', flexShrink: 0,
};

const tag = {
  fontFamily: sans, fontSize: '0.6rem',
  letterSpacing: '0.38em', textTransform: 'uppercase',
  color: 'rgba(255,165,180,0.7)',
};

const heading = {
  fontFamily: serif, fontWeight: 400,
  fontSize: 'clamp(2.2rem, 4.5vw, 4.2rem)',
  letterSpacing: '0.2em', textTransform: 'uppercase',
  color: '#fff', margin: 0, lineHeight: 1.15,
  textShadow: '0 0 80px rgba(255,100,130,0.25)',
};

const sub = {
  fontFamily: serif, fontStyle: 'italic',
  fontSize: 'clamp(1rem, 2vw, 1.65rem)',
  color: 'rgba(255,205,215,0.72)', marginTop: '0.55rem',
  letterSpacing: '0.07em',
};

function TagRow({ label, align = 'left' }) {
  const right = align === 'right';
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      justifyContent: right ? 'flex-end' : 'flex-start',
      gap: '0.9rem', marginBottom: '1.1rem',
    }}>
      {!right && <div style={tick} />}
      <span style={tag}>{label}</span>
      {right && <div style={tick} />}
    </div>
  );
}

function visible(active) {
  return {
    opacity: active ? 1 : 0,
    transition: 'opacity 0.85s ease, transform 0.85s ease',
  };
}

export default function StageOverlay({ stage }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>

      <div style={{
        position: 'absolute', bottom: '11%', left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        ...visible(stage === 0),
        transform: stage === 0 ? 'translateY(0)' : 'translateY(18px)',
      }}>
        <TagRow label="01 — Molecular Structure" align="center" />
        <h2 style={heading}>The Blueprint</h2>
        <p style={sub}>Stable Helix</p>
        <div style={{
          marginTop: '2.2rem', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '0.45rem', opacity: 0.35,
        }}>
          <span style={{ fontFamily: sans, fontSize: '0.52rem', letterSpacing: '0.38em', textTransform: 'uppercase' }}>
            Scroll
          </span>
          <div style={{ width: '1px', height: '1.8rem', background: 'linear-gradient(to bottom, rgba(255,255,255,0.7), transparent)' }} />
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '14%', right: '6%', textAlign: 'right',
        ...visible(stage === 1),
        transform: stage === 1 ? 'translateX(0)' : 'translateX(22px)',
      }}>
        <TagRow label="02 — Cellular Shift" align="right" />
        <h2 style={heading}>Initiating<br />Transformation</h2>
        <p style={sub}>The code begins to rewrite itself</p>
      </div>

      <div style={{
        position: 'absolute', bottom: '11%', left: '6%', textAlign: 'left',
        ...visible(stage === 2),
        transform: stage === 2 ? 'translateX(0)' : 'translateX(-22px)',
      }}>
        <TagRow label="03 — Structural Formation" />
        <h2 style={heading}>Orchestrating<br />Form</h2>
        <p style={sub}>Every strand rewritten with intention</p>
      </div>

      <div style={{
        position: 'absolute', bottom: '9%', left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        ...visible(stage === 3),
        transform: stage === 3 ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.98)',
        transition: 'opacity 0.95s ease, transform 0.95s ease',
      }}>
        <TagRow label="04 — Emergence" align="center" />
        <h2 style={{ ...heading, textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3.8rem)' }}>
          Intelligent Regeneration
        </h2>
        <p style={sub}>Personified</p>
        <a
          href="#"
          style={{
            marginTop: '1.8rem', fontFamily: sans, fontSize: '0.6rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#000', background: 'rgba(255,155,170,0.92)',
            padding: '0.65rem 1.8rem', textDecoration: 'none',
            pointerEvents: 'auto', transition: 'background 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,155,170,0.92)'; }}
        >
          Discover ORVA
        </a>
      </div>

    </div>
  );
}
