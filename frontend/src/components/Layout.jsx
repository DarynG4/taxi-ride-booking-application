import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const year = new Date().getFullYear();

  return (
    <>
      <div className="page-bg" aria-hidden="true"></div>

      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="RideRoot Home">
          <span className="brand-mark">RR</span>
          <span className="brand-text">RideRoot</span>
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="site-nav"
          className={`top-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </NavLink>
          <NavLink to="/services" onClick={() => setMenuOpen(false)}>
            Services
          </NavLink>
          <NavLink to="/booking" onClick={() => setMenuOpen(false)}>
            Book Ride
          </NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </nav>

        <NavLink className="btn btn-outline nav-cta" to="/booking">
          Book now
        </NavLink>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <p>&copy; {year} RideRoot. Built for dependable city travel.</p>
      </footer>
    </>
  );
}

export default Layout;
