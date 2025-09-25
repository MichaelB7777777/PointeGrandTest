import React, { useEffect, useRef, useState } from 'react';

const Amenities: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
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
    <section ref={sectionRef} className={`amenities ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2>
          Larger than<br />
          life amenities
        </h2>

        <div className="amenities-content">
          <div className="left-side">
            <h3>24-hr gym</h3>
            <p className="subtitle">Lorem ipsum dolor sit amet</p>
            <p className="feature">Cabanas with Refrigerators</p>
          </div>

          <div className="right-side">
            <div className="large-image">
              <div className="grey-rectangle gym-large">
                <span className="image-label">GYM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;