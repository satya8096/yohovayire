import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container-fluid px-lg-5">
          <div className="navbar-wrapper">
            <Link to="/" className="logo-section">
              <img
                src={require("./../Assets/yehova-yire-ministries-logo_img.webp")}
                alt="Yehova Yire Ministries"
                className="logo"
              />
            </Link>
            <nav className="desktop-nav">
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                About
              </NavLink>

              <NavLink
                to="/events"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Events
              </NavLink>

              <NavLink
                to="/word-of-god"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Word of God
              </NavLink>

              <NavLink
                to="/donate"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Donate
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Contact
              </NavLink>

              <button className="prayer-btn">Prayer Request</button>
            </nav>
            <button className="hamburger-btn" onClick={() => setMenuOpen(true)}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
      <div
        className={`menu-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      ></div>
      <aside className={`mobile-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link to="/" className="logo-section">
            <img
              src={require("./../Assets/yehova-yire-ministries-logo_img.webp")}
              alt="Yehova Yire Ministries"
              className="logo"
            />
          </Link>
          <button className="close-btn" onClick={closeMenu}>
            ✕
          </button>
        </div>

        <nav className="mobile-nav">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
          <Link to="/events" onClick={closeMenu}>
            Events
          </Link>
          <Link to="/word-of-god" onClick={closeMenu}>
            Word of God
          </Link>
          <Link to="/donate" onClick={closeMenu}>
            Donate
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>

          <button className="mobile-prayer-btn">Prayer Request</button>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
