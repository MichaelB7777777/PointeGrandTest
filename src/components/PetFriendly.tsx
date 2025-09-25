import React, { useEffect, useRef, useState } from 'react';

const PetFriendly: React.FC = () => {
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
    <section ref={sectionRef} className={`pet-friendly ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <div className="image-container">
          <div className="grey-rectangle living-room" />
        </div>
        <h2>
          Pet-friendly,<br />
          two-bedroom apartments<br />
          in Augusta, GA.
        </h2>
        <p>
          Our apartment homes near Ft. Eisenhower come with<br />
          upscale finishes and premium amenities including a fitness<br />
          center, resort-style pool, business center, and bark park.
        </p>
      </div>
    </section>
  );
};

export default PetFriendly;