import React, { useState } from 'react';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar container">
        <div className="nav-wrapper">
          {/* Logo element matches screenshot */}
          <div className="logo-container">
            <div className="logo-sphere"></div>
            <span className="logo-text">peachweb</span>
          </div>

          {/* Desktop Links Center */}
          <div className="nav-links glass-pill">
            <a href="#product" className="nav-item">
              Product <FiChevronDown />
            </a>
            <a href="#usecases" className="nav-item">
              Use Cases <FiChevronDown />
            </a>
            <a href="#resources" className="nav-item">
              Resources <FiChevronDown />
            </a>
            <a href="#pricing" className="nav-item">
              Pricing
            </a>
          </div>

          {/* Desktop Buttons Right */}
          <div className="nav-actions">
            <a href="#login" className="login-link">Login</a>
            <button className="btn btn-glass">Talk to Us</button>
            <button className="btn btn-primary">Get Started</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="mobile-toggle" onClick={() => setIsOpen(true)}>
            <FiMenu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsOpen(false)}>
          <FiX size={32} />
        </button>
        <div className="mobile-links">
          <a href="#product" onClick={() => setIsOpen(false)}>Product</a>
          <a href="#usecases" onClick={() => setIsOpen(false)}>Use Cases</a>
          <a href="#resources" onClick={() => setIsOpen(false)}>Resources</a>
          <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
          <div className="mobile-actions">
            <a href="#login" onClick={() => setIsOpen(false)}>Login</a>
            <button className="btn btn-glass">Talk to Us</button>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
