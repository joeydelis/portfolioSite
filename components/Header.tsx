'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Header() {
  const [headerShow, setHeaderShow] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#hero';
      setActiveSection(hash);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleHeader = () => {
    setHeaderShow(!headerShow);
  };

  return (
    <header id="header" className={`header dark-background ${headerShow ? 'header-show' : ''}`}>
      <i className="header-toggle d-xl-none bi bi-list" onClick={toggleHeader}></i>

      <div className="profile-img">
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #149ddd, #0d6efd)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '48px',
          color: 'white',
          fontWeight: 'bold'
        }}>
          JD
        </div>
      </div>

      <Link href="/" className="logo d-flex align-items-center justify-content-center">
        <h1 className="sitename">Joey D</h1>
      </Link>

      <div className="social-links text-center">
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="twitter">
          <i className="bi bi-twitter-x"></i>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="linkedin">
          <i className="bi bi-linkedin"></i>
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="github">
          <i className="bi bi-github"></i>
        </a>
      </div>

      <nav id="navmenu" className="navmenu">
        <ul>
          <li>
            <a href="#hero" className={activeSection === '#hero' || activeSection === '' ? 'active' : ''}>
              <i className="bi bi-house navicon"></i>Home
            </a>
          </li>
          <li>
            <a href="#about" className={activeSection === '#about' ? 'active' : ''}>
              <i className="bi bi-person navicon"></i> About
            </a>
          </li>
          <li>
            <a href="#projects" className={activeSection === '#projects' ? 'active' : ''}>
              <i className="bi bi-images navicon"></i> Portfolio
            </a>
          </li>
          <li>
            <a href="#contact" className={activeSection === '#contact' ? 'active' : ''}>
              <i className="bi bi-envelope navicon"></i> Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

