const serif = "'Playfair Display', serif";
const sans  = "'Inter', sans-serif";

const NAV_LINKS = ['Home', 'About', 'Science', 'Contact'];

export default function Header() {
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 50,
      padding: '2rem 4rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.25) 70%, transparent 100%)',
      pointerEvents: 'none', boxSizing: 'border-box',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        <span style={{
          fontFamily: serif, fontSize: '1.65rem',
          letterSpacing: '0.58em', fontWeight: 400, color: '#fff', lineHeight: 1,
        }}>
          ORVA
        </span>
        <span style={{
          fontFamily: sans, fontSize: '0.55rem',
          letterSpacing: '0.32em', textTransform: 'uppercase',
          color: 'rgba(255,160,175,0.55)',
        }}>
          Regenerative Science
        </span>
      </div>

      <nav style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', pointerEvents: 'auto' }}>
        {NAV_LINKS.map(label => (
          <a
            key={label}
            href="#"
            style={{
              fontFamily: sans, fontSize: '0.62rem', letterSpacing: '0.22em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
              textDecoration: 'none', transition: 'color 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
          >
            {label}
          </a>
        ))}
        <a
          href="#"
          style={{
            fontFamily: sans, fontSize: '0.6rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: '#000',
            background: 'rgba(255,155,170,0.92)',
            padding: '0.55rem 1.4rem', textDecoration: 'none',
            transition: 'background 0.3s, color 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,155,170,0.92)'; }}
        >
          Get Started
        </a>
      </nav>
    </header>
  );
}
