import React, { useEffect, useRef, useState } from 'react';

const FloorViewer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setIsLoading(true);
          setTimeout(() => setIsLoading(false), 1500);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={`floor-viewer ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2>Available Now</h2>

        {isLoading ? (
          <div className="loading-skeleton">
            <div className="skeleton-box large" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        ) : (
          <>
            <div className="viewer-panels">
              <div className="panel">
                <div className="grey-rectangle floor-plan">
                  <span className="panel-label">3D FLOOR PLAN VIEW</span>
                </div>
              </div>
              <div className="panel">
                <div className="grey-rectangle site-map">
                  <span className="panel-label">SITE MAP VIEW</span>
                  <div className="pool-marker" />
                </div>
              </div>
            </div>

            <div className="floor-info">
              <div className="floor-label">
                <h3>A1</h3>
                <span className="pricing">Starting at $1,459</span>
              </div>
              <p className="details">2 beds / 2 baths / 1,170 sq ft</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default FloorViewer;