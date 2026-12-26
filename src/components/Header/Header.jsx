import "./Header.css";
import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logoImg from "../../../public/images/Gsslogo.png";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [scrolled, setScrolled]         = useState(false);

  const dropdownRef = useRef(null);
  const location    = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(false);
  }, [location]);

  const divisionLinks = [
    { label: "IT Division",          path: "/it-division" },
    { label: "Graphics Division",    path: "/graphics-division" },
    { label: "Recruitment Division", path: "/recruitment-division" },
    { label: "Fashion Division",     path: "/fashion-division" },
  ];

  const isDivisionActive = divisionLinks.some((d) => location.pathname === d.path);

  return (
    <header className={`ssh-header ${scrolled ? "ssh-header--scrolled" : ""}`}>

      {/* Logo */}
      <div className="ssh-logo">
        <NavLink to="/">
          <img src={logoImg} alt="SushMa Synergy Logo" className="ssh-logo-img" />
        </NavLink>
      </div>

      {/* Mobile hamburger */}
      <button
        className="ssh-menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation */}
      <nav className={`ssh-nav ${menuOpen ? "ssh-nav--open" : ""}`}>
        <ul className="ssh-nav-list">

          {/* Home */}
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
              Home
            </NavLink>
          </li>

          {/* Divisions dropdown */}
          <li className="ssh-nav-item" ref={dropdownRef}>
            <button
              className={`ssh-dropdown-btn ${isDivisionActive ? "active" : ""}`}
              onClick={() => setOpenDropdown(!openDropdown)}
              type="button"
            >
              Divisions{" "}
              <span className={`ssh-caret ${openDropdown ? "ssh-caret-up" : ""}`}>▾</span>
            </button>

            <ul className={`ssh-dropdown-menu ${openDropdown ? "show" : ""}`}>
              {divisionLinks.map(({ label, path }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    className={({ isActive }) => isActive ? "active" : ""}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>

          {/* About */}
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
              About
            </NavLink>
          </li>

          {/* Our Collection */}
          <li>
            <NavLink to="/our-collection" className={({ isActive }) => isActive ? "active" : ""}>
              Our Collection
            </NavLink>
          </li>

          {/* Contact CTA */}
          <li className="ssh-nav-cta">
            <NavLink to="/contact" className="ssh-nav-contact-btn">
              <span className="ssh-icon">📞</span> Contact Us
            </NavLink>
          </li>

        </ul>
      </nav>
    </header>
  );
}