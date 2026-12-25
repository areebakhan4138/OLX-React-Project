import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { carsData, bikesData, mobilesData } from '../data/olxdata';
import ChatBox from './shared/ChatBox';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [chatOpen, setChatOpen] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const items = [
    ...(carsData || []),
    ...(bikesData || []),
    ...(mobilesData || []),
  ];

  const product = items.find((item) => String(item.id) === String(id)) || items[0];

  if (!product) {
    return (
      <div className="pdp-wrap">
        <p>Ad nahi mila.</p>
        <Link to="/">Home par wapis jayein</Link>
      </div>
    );
  }

  return (
    <div className="pdp-wrap">
      <div className="pdp-breadcrumb">
        <Link to="/">Home</Link> / <span>{product.category || 'Listings'}</span> /{' '}
        <span>{product.title}</span>
      </div>

      <div className="pdp-layout">
        <div>
          <div className="pdp-box">
            {product.image && (
              <img src={product.image} alt={product.title} className="pdp-hero-img" />
            )}
          </div>

          <div className="pdp-box">
            <h1 className="pdp-price">{product.price}</h1>
            <h2 className="pdp-title">{product.title}</h2>
            <div className="pdp-meta">
              <span>📍 {product.location || 'Karachi'}</span>
              <span>🕒 {product.time || 'Recently posted'}</span>
            </div>

            <div className="pdp-specs">
              <div>
                <div className="pdp-spec-label">Condition</div>
                <div className="pdp-spec-val">{product.condition || 'Used - Good'}</div>
              </div>
              <div>
                <div className="pdp-spec-label">Category</div>
                <div className="pdp-spec-val">{product.category || 'General'}</div>
              </div>
              <div>
                <div className="pdp-spec-label">Ad ID</div>
                <div className="pdp-spec-val">{product.id}</div>
              </div>
            </div>
          </div>

          <div className="pdp-box">
            <h3>Description</h3>
            <p>
              {product.description ||
                'Well-maintained item, documents clear hain. Serious buyers inspection ke liye chat kar sakte hain.'}
            </p>
          </div>
        </div>

        <aside>
          <div className="pdp-card">
            <div className="pdp-seller-top">
              <div className="pdp-avatar">AK</div>
              <div>
                <strong>Ahmad Khan</strong>
                <div className="pdp-spec-label">Member since Oct 2022 • Active today</div>
              </div>
            </div>

            <button
              type="button"
              className="pdp-chat-btn"
              onClick={() => setChatOpen(true)}
            >
              💬 Chat with Seller
            </button>

            <button
              type="button"
              className="pdp-phone-btn"
              onClick={() => setShowPhone((s) => !s)}
            >
              📞 {showPhone ? '0300-1234567' : 'Show Phone Number'}
            </button>
          </div>

          <div className="pdp-card pdp-safety">
            <strong>Safety Tips</strong>
            <ul>
              <li>Public jagah par mil kar item check karein.</li>
              <li>Advance payment bhejne se gurez karein.</li>
              <li>Documents aur accessories verify kar lein.</li>
            </ul>
          </div>
        </aside>
      </div>

      <ChatBox
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        product={product}
        sellerName="Ahmad Khan"
      />
    </div>
  );
}