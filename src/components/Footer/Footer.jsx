import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  return (
    <footer className="ft-footer-section">
      <div className="ft-footer-container">

        {/* COLUMN 1 - BRAND */}
        <div className="ft-footer-col">
          
          {/* LOGO SECTION */}
          <div className="ft-footer-logo-wrap">
            <Link to="/">
              <img 
                src="/images/sushmalogo.jpeg" 
                alt="SushMa Synergy" 
                className="ft-footer-logo-img" 
              />
            </Link>
          </div>

          <p className="ft-footer-text">
            A premium multi-domain solutions company delivering IT, Graphics,
            Recruitment, and Fashion expertise with precision and excellence.
          </p>

          {/* SOCIAL ICONS */}
          <div className="ft-footer-social">
            <a href="#" className="ft-social-icon" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 2 .3 2.4.5.6.3 1 .6 1.4 1.1.5.4.8.9 1.1 1.5.2.4.4 1.2.5 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 2-.5 2.4-.3.6-.6 1-1.1 1.4-.4.5-.9.8-1.5 1.1-.4.2-1.2.4-2.4.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-2-.3-2.4-.5-.6-.3-1-.6-1.4-1.1-.5-.4-.8-.9-1.1-1.5-.2-.4-.4-1.2-.5-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-2 .5-2.4.3-.6.6-1 1.1-1.4.4-.5.9-.8 1.5-1.1.4-.2 1.2-.4 2.4-.5C8.4 2.2 8.8 2.2 12 2.2m0-2.2C8.7 0 8.3 0 7 .1 5.6.2 4.6.5 3.8.9 2.9 1.3 2.2 1.9 1.5 2.6 1 3.1.6 3.7.4 4.3.1 5.1 0 6.1 0 7.5c0 1.3 0 1.7.1 4.9s0 3.6.1 4.9c.1 1.4.3 2.4.6 3.2.2.6.6 1.2 1.1 1.7.7.7 1.4 1.3 2.3 1.7.8.4 1.8.7 3.2.8 1.3.1 1.7.1 4.9.1s3.6 0 4.9-.1c1.4-.1 2.4-.3 3.2-.8.9-.4 1.6-1 2.3-1.7.5-.5.9-1.1 1.1-1.7.3-.8.5-1.8.6-3.2.1-1.3.1-1.7.1-4.9s0-3.6-.1-4.9c-.1-1.4-.3-2.4-.6-3.2-.2-.6-.6-1.2-1.1-1.7C21.4 1.3 20.7.7 19.8.3 19 .1 18 .2 16.6.1 15.3 0 14.9 0 12 0z" />
                <circle cx="18" cy="6" r="1.3" />
                <path d="M12 5.8A6.2 6.2 0 1 0 18.2 12 6.2 6.2 0 0 0 12 5.8m0 10.2A4 4 0 1 1 16 12a4 4 0 0 1-4 4z" />
              </svg>
            </a>

            <a href="#" className="ft-social-icon" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3zm7 0h3.8v1.7h.05c.52-.98 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.24-.02-2.84-1.72-2.84-1.72 0-1.98 1.34-1.98 2.74V21h-4z" />
              </svg>
            </a>

            <a href="#" className="ft-social-icon" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.24 4.24 0 0 0 1.86-2.33c-.82.49-1.72.85-2.67 1.04A4.22 4.22 0 0 0 16.1 4a4.23 4.23 0 0 0-4.22 4.23c0 .33.04.66.1.97A12 12 0 0 1 3.15 5.1a4.23 4.23 0 0 0 1.31 5.63c-.67 0-1.3-.2-1.87-.5v.05a4.23 4.23 0 0 0 3.39 4.14c-.31.08-.64.12-.98.12-.24 0-.48-.02-.71-.07a4.24 4.24 0 0 0 3.95 2.94A8.49 8.49 0 0 1 2 19.54 12 12 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.36 8.36 0 0 0 22.46 6z" />
              </svg>
            </a>
          </div>
        </div>

        {/* COLUMN 2 - DIVISIONS */}
        <div className="ft-footer-col">
          <h4 className="ft-footer-heading">Our Divisions</h4>
          <ul className="ft-footer-links">
           <li><Link to="/it-division">IT Division</Link></li>
           <li><Link to="/graphics-division">Graphics Division</Link></li>
           <li><Link to="/recruitment-division">Recruitment Division</Link></li>
           <li><Link to="/fashion-division">Fashion Division</Link></li>
         </ul>
        </div>

        {/* COLUMN 3 - QUICK LINKS */}
        <div className="ft-footer-col">
          <h4 className="ft-footer-heading">Quick Links</h4>
          <ul className="ft-footer-links">
           <li><Link to="/about">About Us</Link></li>
           <li><HashLink smooth to="/#divisions">Our Services</HashLink></li>
           <li><Link to="/">Portfolio</Link></li>
           <li><Link to="/">Careers</Link></li>
           <li><Link to="/contact">Contact</Link></li>
         </ul>
        </div>

        {/* COLUMN 4 - CONTACT */}
        <div className="ft-footer-col">
          <h4 className="ft-footer-heading">Contact</h4>
          <p className="ft-footer-text">
            SIDCUL Industrial Area,<br />
            Haridwar, Uttarakhand
          </p>
          <p className="ft-footer-text">
            Email: <a href="mailto:contact@sushmasynergy.com" className="ft-footer-link-highlight">contact@sushmasynergy.com</a>
          </p>
          <p className="ft-footer-text">
            Phone: <a href="tel:+916397001234" className="ft-footer-link-highlight">+91 63970 01234</a>
          </p>
        </div>

      </div>

      <div className="ft-footer-bottom">
        © {new Date().getFullYear()} SushMa Synergy — All Rights Reserved.
      </div>
    </footer>
  );
}