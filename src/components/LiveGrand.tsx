import React, { useEffect, useRef, useState } from 'react';

interface LiveGrandProps {
  scrollY: number;
}

const LiveGrand: React.FC<LiveGrandProps> = ({ scrollY }) => {
  const [cardsSpread, setCardsSpread] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const cards = [
    { id: 1, label: 'POOL', color: '#D3D3D3' },
    { id: 2, label: 'BATHROOM', color: '#D3D3D3' },
    { id: 3, label: 'COUPLE', color: '#D3D3D3' },
    { id: 4, label: 'BEDROOM', color: '#D3D3D3' },
    { id: 5, label: 'FRIENDS', color: '#D3D3D3' },
    { id: 6, label: 'LIVING', color: '#D3D3D3' },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (entry.intersectionRatio > 0.4) {
            setTimeout(() => setCardsSpread(true), 800);
          }
        }
      },
      { threshold: [0, 0.2, 0.4, 0.6] }
    );

    observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const getCardTransform = (index: number) => {
    if (!cardsSpread) {
      // Tighter stacked formation matching the frames
      const rotation = -6 + index * 2.5;
      const offsetX = index * 1;  // Very minimal horizontal offset
      const offsetY = index * 1;  // Very minimal vertical offset
      return {
        transform: `rotate(${rotation}deg) translateX(${offsetX}px) translateY(${offsetY}px)`,
        left: '50%',
        top: '50%',
        marginLeft: '-125px',
        marginTop: '-175px',
        zIndex: cards.length - index,
        opacity: isVisible ? (index < 4 ? 1 : 0.8) : 0,
        transition: 'all 0.6s ease-out',
      };
    }

    // Spread horizontally across full width
    const cardWidth = 250;
    const totalCards = cards.length;
    const viewportWidth = window.innerWidth;

    // Cards should slightly overlap and extend beyond viewport edges
    const totalSpacing = viewportWidth + (cardWidth * 0.5);
    const spacing = totalSpacing / (totalCards - 1);
    const leftPosition = -cardWidth * 0.25 + index * spacing;

    return {
      transform: 'rotate(0deg) translateZ(0)',
      left: `${leftPosition}px`,
      top: '50%',
      marginLeft: '0',
      marginTop: '-175px',
      zIndex: 1,
      opacity: 1,
      transition: 'all 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
    };
  };

  return (
    <section ref={sectionRef} className="live-grand">
      {/* Title appears when cards spread */}
      {cardsSpread && (
        <h2 className="live-grand-title">Live Grand</h2>
      )}

      {/* Cards container */}
      <div className={`cards-wrapper ${cardsSpread ? 'spread' : 'stacked'}`}>
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="lifestyle-card"
            style={getCardTransform(index)}
          >
            <div
              className="card-image"
              style={{ backgroundColor: card.color }}
            >
              <span className="card-label">{card.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      {cardsSpread && (
        <div className="live-grand-description">
          <h3>Live grande.</h3>
          <p>
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit. Ut<br />
            et massa mi dolor set conda.
          </p>
        </div>
      )}
    </section>
  );
};

export default LiveGrand;