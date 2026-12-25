import React from 'react';
import './App.css';
import './CategoryGrid.css';
import ListingsSection from './components/shared/ListingsSection';
import Footer from './components/Footer';
import { Link } from 'react-router-dom';
import { categories, carsData, bikesData, mobilesData } from './data/olxdata';

function App() {
  return (
    <div className="olx-container">
      {/* ===== 1. TOP HEADER BAR ===== */}
      <header className="top-header">
        <div className="header-inner">
          <div className="header-left">
            <div className="olx-logo-tab">
              <span className="olx-logo-text">olx</span>
            </div>

            <a href="#motors" className="top-nav-item">
              <span className="nav-icon">🚗</span>
              <span>Motors</span>
            </a>

            <a href="#property" className="top-nav-item">
              <span className="nav-icon">🏠</span>
              <span>Property</span>
            </a>
          </div>
                    <Link to="/calculator" className="login-link">
            🧮 Calculator
          </Link>
          <div className="header-right">
            <a href="#login" className="login-link">Login</a>
            <button className="sell-btn">
              <span className="sell-btn-inner">+ SELL</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== 2. SEARCH BAR SECTION ===== */}
      <div className="search-section">
        <div className="search-inner">
          <div className="location-box">
            <span className="pin-icon">📍</span>
            <select defaultValue="Pakistan" className="location-select">
              <option value="Pakistan">Pakistan</option>
              <option value="Karachi">Karachi</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
            </select>
          </div>

          <div className="search-input-box">
            <input
              type="text"
              placeholder="Find Cars, Mobile Phones and more..."
              className="search-input"
            />
            <button className="search-btn">
              <span className="search-icon">🔍</span> Search
            </button>
          </div>
        </div>
      </div>

      {/* ===== 3. CATEGORIES BAR ===== */}
      <nav className="categories-bar">
        <div className="categories-inner">
          <button className="all-categories-btn">
            All Categories <span className="arrow-down">⌄</span>
          </button>
          <a href="#mobile-phones">Mobile Phones</a>
          <a href="#cars">Cars</a>
          <a href="#motorcycles">Motorcycles</a>
          <a href="#houses">Houses</a>
          <a href="#video-audios">Video-Audios</a>
          <a href="#tablets">Tablets</a>
          <a href="#land-plots">Land & Plots</a>
        </div>
      </nav>

      {/* ===== 4. MAIN BANNERS SECTION ===== */}
      <main className="main-content">
        <div className="banner-wrapper">
          <div className="bazaarfest-banner">
            <div className="bf-left">
              <span className="coca-cola-text">Coca-Cola</span>
              <span className="presents-text">Presents</span>
            </div>
            <div className="bf-center">
              <h2 className="bf-title">BAZAARFEST 5.0</h2>
              <p className="bf-date">25TH-26TH DECEMBER</p>
              <p className="bf-venue">Lahore Fort, Picture Wall Facade</p>
            </div>
            <div className="bf-right">
              <p className="bf-artists">
                Ustad Fareed Ayaz & Abu Muhammad • Billy X • Jessica Zakria Iqbal • Maanu
              </p>
            </div>
          </div>
        </div>

        <div className="banner-wrapper">
          <div className="onedot-banner">
            <h2>ONE DOT</h2>
            <p>NOW AVAILABLE IN BERRY FROST</p>
          </div>
        </div>
      </main>

      {/* ===== 5. CATEGORY ICON GRID ===== */}
      <section className="olx-cat-section" aria-label="Categories">
        <div className="olx-cat-grid">
          {categories.map((item) => (
            <button type="button" key={item.id} className="olx-cat-card">
              <span className="olx-cat-box" aria-hidden="true">
                {item.icon}
              </span>
              <span className="olx-cat-label">{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== 6. LISTINGS SECTIONS ===== */}
      <ListingsSection title="Cars" items={carsData} />
      <ListingsSection title="Bikes" items={bikesData} />
      <ListingsSection title="Mobile Phones" items={mobilesData} />

      <Footer />

      
    </div>
  );
}

export default App;