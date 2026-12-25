import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ListingsSection.css';

export default function ListingsSection({ title, items }) {
  const [likedIds, setLikedIds] = useState({});

  const toggleLike = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="olx-listings-section">
      <div className="olx-listings-header">
        <h2 className="olx-listings-title">{title}</h2>
        <a href={`#${title.toLowerCase().replace(/\s+/g, '-')}`} className="olx-view-more">
          View More
        </a>
      </div>

      <div className="olx-listings-grid">
        {items.map((item) => {
          const isLiked = !!likedIds[item.id];
          return (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              state={{ product: item }}
              className="olx-ad-card-link"
            >
              <article className="olx-ad-card">
                <div className="olx-ad-img-wrap">
                  <img src={item.image} alt={item.title} className="olx-ad-img" />
                  {item.badge && <span className="olx-ad-badge">{item.badge}</span>}
                </div>

                <div className="olx-ad-body">
                  <div className="olx-ad-price-row">
                    <span className="olx-ad-price">{item.price}</span>
                    <button
                      type="button"
                      className={`olx-heart-btn ${isLiked ? 'active' : ''}`}
                      onClick={(e) => toggleLike(e, item.id)}
                      aria-label="Save ad"
                    >
                      {isLiked ? '♥' : '♡'}
                    </button>
                  </div>

                  <h3 className="olx-ad-title">{item.title}</h3>
                  {item.meta && <p className="olx-ad-meta">{item.meta}</p>}
                  <p className="olx-ad-location">{item.location}</p>
                  <span className="olx-ad-time">{item.time}</span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}