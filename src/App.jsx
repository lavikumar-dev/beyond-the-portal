import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import KineticScene from "./experiences/kinetic/KineticScene.jsx";

export default function App() {
  return (
    <main className="portfolio-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home"><span className="wordmark-symbol">K.</span><span>INDEPENDENT DEVELOPER</span></a>
        <nav className="main-nav" aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="availability" href="mailto:hello@example.com"><span /> Available for select work</a>
      </header>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span>01</span> DIGITAL CRAFT / INTERACTIVE SYSTEMS</p>
          <h1>Ideas made<br /><em>to move.</em></h1>
          <p className="hero-description">I design and build distinctive digital experiences — bringing thoughtful interfaces, playful interaction and technology together.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <span>↗</span></a><a className="text-link" href="#about">A little about me <span>↓</span></a></div>
          <div className="hero-meta"><span>DESIGN-LED DEVELOPMENT</span><span>INDIA · WORKING WORLDWIDE</span></div>
        </div>
        <div className="object-stage" aria-label="Interactive 3D sculpture. Drag the object or move your cursor around it.">
          <div className="stage-label"><span>FORM STUDY</span><span>NO. 001</span></div>
          <Suspense fallback={<div className="scene-loading">Preparing the object…</div>}>
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7.2], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
              <AdaptiveDpr pixelated /><KineticScene /><Preload all />
            </Canvas>
          </Suspense>
          <div className="stage-instruction"><span className="drag-icon">↗</span> DRAG TO EXPLORE <i /> MOVE TO DISTURB</div>
          <div className="stage-index">FIG. 01 — KINETIC STUDY</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line" /><span className="hero-bottom-note">BUILT WITH CURIOSITY & CODE</span></div>
      </section>
      <section className="intro-strip" id="about"><p className="eyebrow">A PRACTICE IN PROGRESS</p><p className="strip-copy">Not just pixels on a screen. <em>Experiences with a point of view.</em></p><span className="strip-number">01 / 03</span></section>
      <section className="work-section" id="work">
        <div className="section-heading"><div><p className="eyebrow">SELECTED EXPERIMENTS</p><h2>Made with intent.</h2></div><span>THE WORK WILL SPEAK.</span></div>
        <div className="work-placeholder"><span className="work-number">PROJECT INDEX / 001</span><p>Real projects. Real process.<br /><em>Coming into focus.</em></p><span className="work-mark">↗</span></div>
      </section>
      <footer className="site-footer" id="contact">
        <div><p className="eyebrow">HAVE SOMETHING INTERESTING?</p><h2>Let's make it<br /><em>matter.</em></h2></div>
        <a className="footer-contact" href="mailto:hello@example.com">Start a conversation <span>↗</span></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} — INDEPENDENT DEVELOPER</span><span>DESIGNED & BUILT WITH CARE</span></div>
      </footer>
    </main>
  );
}
