import React from 'react';
import './Footer.css'; // ✅ Make sure this line exists!

const Footer = () => {
  return (
    <footer className="trip-footer">
      <div className="footer-content">
        
        {/* Top Section: Links Columns */}
        <div className="footer-links">
          
          <div className="footer-column">
            <h4>About Tripadvisor</h4>
            <a href="#">About Us</a>
            <a href="#">Press</a>
            <a href="#">Resources and Policies</a>
            <a href="#">Careers</a>
            <a href="#">Trust & Safety</a>
            <a href="#">Contact us</a>
            <a href="#">Tripadvisor Technology Blog</a>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#">Write a review</a>
            <a href="#">Add a Place</a>
            <a href="#">Join</a>
            <a href="#">Travellers' Choice</a>
            <a href="#">Help Centre</a>
            <a href="#">Travel Stories</a>
          </div>

          <div className="footer-column">
            <h4>Do Business With Us</h4>
            <a href="#">Owners & DMO/CVB</a>
            <a href="#">Business Advantage</a>
            <a href="#">Sponsored Placements</a>
            <a href="#">Advertise with Us</a>
            <a href="#">Access our Content API</a>
            
            <h4 className="app-heading">Get The App</h4>
            <a href="#">iPhone App</a>
            <a href="#">Android App</a>
          </div>

          <div className="footer-column">
            <h4>Tripadvisor Sites</h4>
            <p>Book tours and attraction tickets on <a href="#" className="inline-link">Viator</a></p>
          </div>

        </div>

        {/* Divider Line */}
        <hr className="footer-divider" />

        {/* Bottom Section */}
        <div className="footer-bottom">
            
            {/* Left Side: Legal & Logo */}
            <div className="footer-left">
                <div className="footer-brand">
                    <div className="brand-logo">🦉</div> 
                    <div className="copyright-text">
                        <span className="year">© 2026 Tripadvisor LLC</span> All rights reserved.
                    </div>
                </div>
                
                <div className="legal-links">
                    <a href="#">Terms of Use</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Cookie Consent</a>
                    <a href="#">Site Map</a>
                    <a href="#">How the site works</a>
                    <a href="#">Contact us</a>
                </div>

                <p className="footer-disclaimer">
                    This is the version of our website addressed to speakers of English in India. If you are a resident of another country, please select the appropriate version in the drop-down menu.
                </p>
            </div>

            {/* Right Side: Selectors & Socials */}
            <div className="footer-right">
                <div className="footer-selectors">
                    <select className="footer-dropdown">
                        <option>₹ INR</option>
                        <option>$ USD</option>
                        <option>€ EUR</option>
                    </select>
                    <select className="footer-dropdown">
                        <option>India</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                    </select>
                </div>

                <div className="footer-socials">
                    <a href="#" className="social-icon">F</a>
                    <a href="#" className="social-icon">X</a>
                    <a href="#" className="social-icon">P</a>
                    <a href="#" className="social-icon">I</a>
                    <a href="#" className="social-icon">Y</a>
                </div>
            </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;