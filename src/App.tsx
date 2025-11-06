import { Link, Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function App() {
  const location = useLocation();
  const [headerShow, setHeaderShow] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const links = document.querySelectorAll('.navmenu a');
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === hash) {
          link.classList.add('active');
        }
      });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [location]);

  const toggleHeader = () => {
    setHeaderShow(!headerShow);
  };

  return (
    <div className="app">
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

        <Link to="/" className="logo d-flex align-items-center justify-content-center">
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
              <a href="#hero" className={location.hash === '' || location.hash === '#hero' ? 'active' : ''}>
                <i className="bi bi-house navicon"></i>Home
              </a>
            </li>
            <li>
              <a href="#about" className={location.hash === '#about' ? 'active' : ''}>
                <i className="bi bi-person navicon"></i> About
              </a>
            </li>
            <li>
              <a href="#projects" className={location.hash === '#projects' ? 'active' : ''}>
                <i className="bi bi-images navicon"></i> Portfolio
              </a>
            </li>
            <li>
              <a href="#contact" className={location.hash === '#contact' ? 'active' : ''}>
                <i className="bi bi-envelope navicon"></i> Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer id="footer" className="footer position-relative light-background">
        <div className="container">
          <div className="copyright text-center">
            <p>© <span>Copyright</span> <strong className="px-1 sitename">Joey D</strong> <span>All Rights Reserved</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}


