import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import GlobalFish from './components/GlobalFish';
import CustomCursor from './components/CustomCursor';
import './App.css';

function App() {
  const heroBgRef = useRef(null);

  // Parallax background effect for the hero section
  const handleHeroHover = (e) => {
    if (!heroBgRef.current) return;
    
    // Calculate mouse position relative to window center
    const x = (e.clientX / window.innerWidth - 0.5) * 20; 
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    // Apply a light transform to pan the background subtly opposite to mouse
    heroBgRef.current.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
  };

  const handleHeroLeave = () => {
    if (!heroBgRef.current) return;
    heroBgRef.current.style.transform = `translate(0px, 0px) scale(1)`;
  };

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />
      <GlobalFish />

      {/* Hero Section */}
      <section 
        className="hero-section section" 
        id="home"
        onMouseMove={handleHeroHover}
        onMouseLeave={handleHeroLeave}
      >
        <div className="hero-bg" ref={heroBgRef}></div>
        
        <div className="honors-badge">
          <span className="w">W.</span>
          <span>Honors</span>
        </div>
      </section>

      {/* Content Section 1 */}
      <section className="section content-section section-1" id="product">
        <div className="container">
          <h2 className="section-title">A New Dimension</h2>
          <p className="section-title section-subtitle">Dive deep into the aesthetic waters of modern web design with seamless GSAP animations.</p>
        </div>
      </section>

      {/* Content Section 2 */}
      <section className="section content-section section-2" id="usecases">
        <div className="container flex-center">
          <div>
            <h2 className="section-title">Fluid Experiences</h2>
            <p className="section-title section-subtitle">Everything moves like water. Scroll down to see the fish organically respond to your position.</p>
          </div>
        </div>
      </section>

      {/* Content Section 3 */}
      <section className="section content-section section-3" id="pricing">
        <div className="container flex-center">
          <div>
            <h2 className="section-title">Reaching the Depths</h2>
            <p className="section-title section-subtitle">You have explored the end of the ocean.</p>
            <div className="flex-center" style={{marginTop: '2rem'}}>
              <button className="btn btn-primary">Start Your Journey</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
