import { useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import PortalWorld from "./components/PortalWorld.jsx";

export default function App() {
  const [movement, setMovement] = useState({ forward: false, backward: false, left: false, right: false });
  const [entered, setEntered] = useState(false);

  const setDirection = useCallback((direction, pressed) => {
    setMovement((current) => ({ ...current, [direction]: pressed }));
  }, []);

  const handlePortalEntry = useCallback(() => {
    setEntered(true);
    setMovement({ forward: false, backward: false, left: false, right: false });
  }, []);

  return (
    <main className="experience">
      <div className="canvas-shell" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 3.2, 8], fov: 52, near: 0.1, far: 100 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#09110f"]} />
          <fog attach="fog" args={["#09110f", 12, 34]} />
          <PortalWorld movement={movement} onPortalEntry={handlePortalEntry} entered={entered} />
          <Preload all />
        </Canvas>
      </div>

      {!entered ? (
        <>
          <header className="brand">
            <span className="brand-mark">✦</span>
            <span>BEYOND THE PORTAL</span>
          </header>

          <section className="intro-copy">
            <p className="eyebrow">AN INTERACTIVE DEVELOPER PORTFOLIO</p>
            <h1>Every world<br /><em>has a doorway.</em></h1>
            <p className="instruction">Walk forward to discover mine.</p>
            <div className="desktop-hint">
              <kbd>W</kbd><kbd>↑</kbd><span>MOVE FORWARD</span>
            </div>
          </section>

          <div className="bottom-note">
            <span className="pulse-dot" />
            <span>THE GATEWAY AWAITS</span>
          </div>

          <TouchControls onDirection={setDirection} />
          <button className="skip-button" onClick={handlePortalEntry}>Skip intro <span>↗</span></button>
        </>
      ) : (
        <div className="arrival-screen">
          <p className="eyebrow">THE GATEWAY HAS OPENED</p>
          <h1>Welcome<br /><em>to my world.</em></h1>
          <p>The next chapter of this portfolio is being forged.</p>
          <span className="arrival-caption">BEYOND THE PORTAL · CHAPTER 01</span>
        </div>
      )}
    </main>
  );
}

function TouchControls({ onDirection }) {
  const bind = (direction) => ({
    onPointerDown: (event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); onDirection(direction, true); },
    onPointerUp: () => onDirection(direction, false),
    onPointerCancel: () => onDirection(direction, false),
    onLostPointerCapture: () => onDirection(direction, false),
  });

  return (
    <div className="touch-controls" aria-label="Movement controls">
      <button aria-label="Move left" {...bind("left")}>←</button>
      <div className="vertical-controls">
        <button aria-label="Move forward" {...bind("forward")}>↑</button>
        <button aria-label="Move backward" {...bind("backward")}>↓</button>
      </div>
      <button aria-label="Move right" {...bind("right")}>→</button>
    </div>
  );
}