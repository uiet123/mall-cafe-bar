import React, { useState, useEffect } from 'react';
import { Coffee, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo flex items-center gap-2">
          <Coffee size={32} className="logo-icon" />
          <span className="font-serif font-bold text-xl tracking-tight">The Mall Cafe</span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>Story</a>
          <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Highlights</a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
          <a href="#contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Visit Us</a>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
          transition: all var(--transition-normal);
          padding: 1.5rem 0;
          color: var(--text-light);
        }
        
        .header.scrolled {
          padding: 1rem 0;
          background: rgba(59, 42, 37, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: var(--shadow-sm);
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-icon {
          color: var(--accent-primary);
        }
        
        .text-xl { font-size: 1.5rem; }
        .tracking-tight { letter-spacing: -0.02em; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }

        .nav-links a:not(.btn) {
          font-weight: 500;
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          position: relative;
        }

        .nav-links a:not(.btn)::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background: var(--accent-primary);
          transition: width var(--transition-normal);
        }

        .nav-links a:not(.btn):hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: none;
          color: var(--text-light);
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block;
            z-index: 1000;
          }
          
          .nav-links {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            flex-direction: column;
            justify-content: center;
            background: rgba(59, 42, 37, 0.98);
            backdrop-filter: blur(20px);
            padding: 2rem;
            gap: 2.5rem;
            transform: translateY(-100%);
            opacity: 0;
            transition: all var(--transition-slow);
            pointer-events: none;
            z-index: 999;
          }
          
          .nav-links.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }

          .nav-links a {
            font-size: 1.5rem;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.4s ease;
          }

          .nav-links.open a {
            opacity: 1;
            transform: translateY(0);
          }

          .nav-links a:nth-child(1) { transition-delay: 0.1s; }
          .nav-links a:nth-child(2) { transition-delay: 0.2s; }
          .nav-links a:nth-child(3) { transition-delay: 0.3s; }
          .nav-links a:nth-child(4) { transition-delay: 0.4s; }
        }
      `}</style>
    </header>
  );
}
