import { useEffect, useRef } from 'react';

function Navigation() {
  const navRef = useRef(null);

  useEffect(() => {
    const closeDropdowns = () => {
      if (!navRef.current) return;
      navRef.current.querySelectorAll('details[open]').forEach((dropdown) => {
        dropdown.open = false;
      });
    };

    const handleOutsidePointer = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeDropdowns();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') closeDropdowns();
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (event) => {
    const summary = event.target instanceof Element
      ? event.target.closest('summary')
      : null;
    const activeDropdown = summary ? summary.closest('.nav-dropdown') : null;

    if (!navRef.current) return;

    if (activeDropdown) {
      event.preventDefault();
      const shouldOpen = !activeDropdown.open;
      navRef.current.querySelectorAll('details[open]').forEach((dropdown) => {
        if (dropdown !== activeDropdown) {
          dropdown.open = false;
        }
      });
      activeDropdown.open = shouldOpen;
      return;
    }

    navRef.current.querySelectorAll('details[open]').forEach((dropdown) => {
      dropdown.open = false;
    });
  };

  return (
    <header>
      <div className="brand">
        <a className="brand-mark" href="#home" aria-label="Kwande Local Government home">
          <img src="/assets/icons/kwande%20icon.jpeg" alt="" />
        </a>
        <div className="brand-copy">
          <h1>KWANDE</h1>
        </div>
      </div>
      <div className="nav-menu">
        <input
          className="nav-toggle-checkbox"
          type="checkbox"
          id="primary-menu-toggle"
          aria-label="Toggle main navigation"
        />
        <label className="nav-toggle" htmlFor="primary-menu-toggle">
          <span className="hamburger-icon" aria-hidden="true">
            <span></span><span></span><span></span>
          </span>
          <span>Menu</span>
        </label>
        <nav
          className="site-nav"
          id="primary-navigation"
          aria-label="Main navigation"
          ref={navRef}
          onClickCapture={handleNavClick}
        >
          <a href="#home">Home</a>
          <a href="#contact">Report an Issue</a>
          <a href="#wards">Wards &amp; Districts</a>
          <details className="nav-dropdown">
            <summary>Services</summary>
            <div className="dropdown-menu">
              <a href="#services">Pay Levies</a>
              <a href="#services">Staff Training</a>
              <a href="#services">Marriage Registry</a>
              <a href="#services">Waste Collection</a>
            </div>
          </details>
          <details className="nav-dropdown">
            <summary>Government</summary>
            <div className="dropdown-menu">
              <a href="#government-overview">Overview</a>
              <a href="#vision-mission">Vision &amp; Mission</a>
              <a href="#executive-chairman">Executive Chairman</a>
              <a href="#executive-council">Executive Council</a>
              <a href="#legislative-council">Legislative Council</a>
              <a href="#technical-advisers">Chief Technical Advisers</a>
              <a href="#management-team">Management Team</a>
              <a href="political-appointees.html">Political Appointees</a>
              <a href="#past-chairmen">Past Chairmen/House of Reps</a>
            </div>
          </details>
          <details className="nav-dropdown">
            <summary>About</summary>
            <div className="dropdown-menu">
              <a href="historical-background.html">Historical Background</a>
              <a href="#people-culture">People, Arts &amp; Culture</a>
              <a href="#traditional-rulers">Traditional Rulers</a>
              <a href="#mining">Mining</a>
              <a href="#markets">Markets</a>
            </div>
          </details>
          <a href="#news">News</a>
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
