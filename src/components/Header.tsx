import React, { useState } from 'react';

interface HeaderProps {
  scrollY: number;
  onApplyToday: () => void;
}

const Header: React.FC<HeaderProps> = ({ scrollY, onApplyToday }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isVisible = scrollY < 500;
  const isSolid = scrollY > 100;

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <header
        className={`fixed-header ${isVisible ? 'visible' : 'hidden'} ${isSolid ? 'solid' : 'transparent'}`}
      >
        <div className="header-content">
          <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
          <div className="logo">
            <span className="logo-icon" style={{ color: '#FF6B35' }}>📍</span>
            <span className="logo-text">
              POINTE GRAND<br />
              <span className="logo-subtext">AUGUSTA</span>
            </span>
          </div>
          <button className="apply-button" onClick={onApplyToday}>
            Apply Today
          </button>
        </div>
      </header>

      {/* Full-screen Menu */}
      <div className={`fullscreen-menu ${menuOpen ? 'open' : ''}`}>
        <div className="menu-container">
          <div className="menu-left">
            <nav className="menu-nav">
              <a href="#floor-plans">Floor Plans</a>
              <a href="#amenities">Amenities</a>
              <a href="#photos">Photos</a>
              <a href="#schedule-tour">Schedule Tour</a>
            </nav>
            <div className="menu-footer">
              <div className="menu-links">
                <a href="#contact">Contact Us</a>
                <a href="#faq">FAQ</a>
              </div>
              <div className="social-links">
                <a href="#facebook">Facebook</a>
                <a href="#instagram">Instagram</a>
              </div>
            </div>
          </div>
          <div className="menu-right">
            <div className="menu-card virtual-tour">
              <div className="card-overlay">
                <h3>Virtual Tour</h3>
              </div>
            </div>
            <div className="menu-card resident-login">
              <div className="card-overlay">
                <h3>Resident Login</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;