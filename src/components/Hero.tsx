import React from 'react';

interface HeroProps {
  scrollY: number;
}

const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  // Parallax and scale effect based on scroll
  const parallaxOffset = scrollY * -0.5;
  const scaleValue = Math.max(0.8, 1 - scrollY * 0.0003);
  const opacity = Math.max(0.3, 1 - scrollY * 0.001);

  return (
    <section className="hero">
      <div
        className="hero-background"
        style={{
          transform: `translateY(${parallaxOffset}px) scale(${scaleValue})`,
          opacity: opacity
        }}
      />
      <div className="hero-content" style={{ opacity: opacity }}>
        <h2>Modern 2 bedrooms in Augusta, GA</h2>
        <h1>Welcome home</h1>
      </div>
    </section>
  );
};

export default Hero;