import React from 'react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="olx-footer">
      {/* ===== 1. APP DOWNLOAD BANNER ===== */}
      <div className="olx-app-banner">
        <div className="olx-app-inner">
          <div className="olx-app-text">
            <h3>Find amazing deals on the go.</h3>
            <p className="olx-app-highlight">Download OLX app now!</p>
          </div>

          <div className="olx-app-mockup">
            <img
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80"
              alt="OLX Mobile App"
            />
          </div>

          <div className="olx-store-badges">
            <a href="#appstore" className="store-badge">
              <span className="store-small">Download on the</span>
              <span className="store-big">App Store</span>
            </a>
            <a href="#googleplay" className="store-badge">
              <span className="store-small">GET IT ON</span>
              <span className="store-big">Google Play</span>
            </a>
            <a href="#appgallery" className="store-badge">
              <span className="store-small">EXPLORE IT ON</span>
              <span className="store-big">AppGallery</span>
            </a>
          </div>
        </div>
      </div>

      {/* ===== 2. FOOTER LINKS SECTION ===== */}
      <div className="olx-footer-links-wrap">
        <div className="olx-footer-links-inner">
          <div className="footer-col">
            <h4>Popular Categories</h4>
            <a href="#cars">Cars</a>
            <a href="#flats">Flats for rent</a>
            <a href="#mobiles">Mobile Phones</a>
            <a href="#jobs">Jobs</a>
          </div>

          <div className="footer-col">
            <h4>Trending Searches</h4>
            <a href="#bikes">Bikes</a>
            <a href="#watches">Watches</a>
            <a href="#books">Books</a>
            <a href="#dogs">Dogs</a>
          </div>

          <div className="footer-col">
            <h4>About Us</h4>
            <a href="#blog">OLX Blog</a>
            <a href="#contact">Contact Us</a>
            <a href="#business">OLX for Businesses</a>
          </div>

          <div className="footer-col">
            <h4>OLX</h4>
            <a href="#help">Help</a>
            <a href="#sitemap">Sitemap</a>
            <a href="#terms">Terms of use</a>
            <a href="#privacy">Privacy Policy</a>
          </div>

          <div className="footer-col footer-follow">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#x" aria-label="X">𝕏</a>
              <a href="#fb" aria-label="Facebook">f</a>
              <a href="#yt" aria-label="YouTube">▶</a>
              <a href="#ig" aria-label="Instagram">📷</a>
            </div>

            <button type="button" className="google-pref-btn">
              <span className="g-icon">G</span> Add as preferred source on Google
            </button>

            <button type="button" className="back-to-top-btn" onClick={scrollToTop}>
              ^ Back to top
            </button>
          </div>
        </div>
      </div>

      {/* ===== 3. BOTTOM COPYRIGHT BAR ===== */}
      <div className="olx-footer-bottom">
        <div className="olx-footer-bottom-inner">
          <p>
            Buy with Delivery: OLX connects you with the seller. The seller is responsible for the item and delivery.
          </p>
          <p>
            <strong>Classifieds in Pakistan.</strong> © 2006–2026 OLX
          </p>
        </div>
      </div>
    </footer>
  );
}