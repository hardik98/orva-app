import { useRef } from 'react';
import { useScene } from './hooks/useScene';
import Header from './components/Header';
import StageOverlay from './components/StageOverlay';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const mountRef         = useRef(null);
  const scrollContainerRef = useRef(null);
  const stage            = useScene(mountRef, scrollContainerRef);

  return (
    <div style={{ width: '100%', height: '100vh', background: '#000', overflow: 'hidden', position: 'relative', color: '#fff' }}>
      <Header />

      <div ref={mountRef} style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }} />

      <div
        ref={scrollContainerRef}
        style={{ position: 'absolute', inset: 0, zIndex: 10, overflowY: 'auto', overflowX: 'hidden' }}
      >
        <div style={{ width: '100%', height: '1000vh' }} />
      </div>

      <StageOverlay stage={stage} />
      <ProgressBar stage={stage} />
    </div>
  );
}
