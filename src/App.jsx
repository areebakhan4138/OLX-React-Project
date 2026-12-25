import React from 'react';
import './App.css';
import './CategoryGrid.css';
import ListingsSection from './ListingsSection';
import Footer from './Footer';

const categories = [
  { id: 1, title: 'Mobiles', icon: '📱' },
  { id: 2, title: 'Vehicles', icon: '🚗' },
  { id: 3, title: 'Property For Sale', icon: '🏠' },
  { id: 4, title: 'Property For Rent', icon: '🔑' },
  { id: 5, title: 'Electronics & Home...', icon: '📷' },
  { id: 6, title: 'Bikes', icon: '🏍️' },
  { id: 7, title: 'Business, Industrial &...', icon: '🚜' },
  { id: 8, title: 'Services', icon: '🖌️' },
  { id: 9, title: 'Jobs', icon: '💼' },
  { id: 10, title: 'Animals', icon: '🐓' },
  { id: 11, title: 'Furniture & Home Decor', icon: '🪑' },
  { id: 12, title: 'Fashion & Beauty', icon: '👗' },
  { id: 13, title: 'Books, Sports & Hobbies', icon: '📚' },
  { id: 14, title: 'Kids', icon: '🧸' },
];

const carsData = [
  {
    id: 'c1',
    price: 'Rs 23 Lacs',
    title: 'Suzuki Wagon R 2017',
    meta: '2017 • 68,810 km • Petrol',
    location: 'Gulistan-e-Jauhar Block 13, Karachi',
    time: '1 week ago',
    badge: '20:12',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80',
  },
  {
    id: 'c2',
    price: 'Rs 10.90 Lacs',
    title: 'Suzuki Bolan 2012',
    meta: '2012 • 12,345 km • Petrol',
    location: 'Bahadurabad, Karachi',
    time: '3 weeks ago',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80',
  },
  {
    id: 'c3',
    price: 'Rs 50.45 Lacs',
    title: 'Hyundai Elantra GLS 2.0 2021',
    meta: '2021 • 80,000 km • Petrol',
    location: 'Johar Town Phase 1, Lahore',
    time: '5 days ago',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80',
  },
  {
    id: 'c4',
    price: 'Rs 79.50 Lacs',
    title: 'Changan Oshan X7 2025 (FEATURE SENSE 7 SEATER)',
    meta: '2025 • 19,500 km • Petrol',
    location: 'SMCHS - Sindhi Muslim Society, Karachi',
    time: '4 weeks ago',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&q=80',
  },
];

const bikesData = [
  {
    id: 'b1',
    price: 'Rs 1.65 Lacs',
    title: 'Honda CG 125 2024',
    meta: '2024 • 4,200 km • Petrol',
    location: 'Nazimabad, Karachi',
    time: '2 days ago',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500&q=80',
  },
  {
    id: 'b2',
    price: 'Rs 1.15 Lacs',
    title: 'United US 70 Model 2023',
    meta: '2023 • 9,000 km • Petrol',
    location: 'North Nazimabad, Karachi',
    time: '6 days ago',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&q=80',
  },
  {
    id: 'b3',
    price: 'Rs 4.80 Lacs',
    title: 'Yamaha YBR 125G',
    meta: '2022 • 14,500 km • Petrol',
    location: 'Gulshan-e-Iqbal, Karachi',
    time: '1 week ago',
    image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=500&q=80',
  },
  {
    id: 'b4',
    price: 'Rs 2.35 Lacs',
    title: 'Suzuki GD 110S',
    meta: '2023 • 6,100 km • Petrol',
    location: 'DHA Phase 5, Lahore',
    time: '2 weeks ago',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&q=80',
  },
];

const mobilesData = [
  {
    id: 'm1',
    price: 'Rs 1,45,000',
    title: 'iPhone 14 Pro 128GB PTA Approved',
    meta: 'Used • 88% Battery Health',
    location: 'Saddar, Karachi',
    time: '1 day ago',
    image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&q=80',
  },
  {
    id: 'm2',
    price: 'Rs 68,000',
    title: 'Samsung Galaxy S22 5G',
    meta: 'Used • 8/128GB',
    location: 'Clifton, Karachi',
    time: '4 days ago',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80',
  },
  {
    id: 'm3',
    price: 'Rs 36,500',
    title: 'Realme Note 60 Box Packed',
    meta: 'New • Official Warranty',
    location: 'Hyderi Market, Karachi',
    time: '3 days ago',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80',
  },
  {
    id: 'm4',
    price: 'Rs 54,000',
    title: 'Google Pixel 6a PTA Approved',
    meta: 'Used • 6/128GB',
    location: 'Gulberg, Lahore',
    time: '1 week ago',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80',
  },
];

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

      {/* 👇 AGLI PIC KA CODE YAHAN IS COMMENT K NEECHE AAYEGA 👇 */}
    </div>
  );
}

export default App;