import { useState } from 'react';
import { formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onViewDetails, onBuyNow }) {
  const { addToCart, openDrawer } = useCart();
  const [selectedStorageIdx, setSelectedStorageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const storageObj = product.storageOptions[selectedStorageIdx];
  const colorObj = product.colors[selectedColorIdx];

  const handleAddToCart = () => {
    addToCart(product.id, storageObj.size, colorObj.name, 1);
    openDrawer();
  };

  const handleBuyNow = () => {
    addToCart(product.id, storageObj.size, colorObj.name, 1);
    onBuyNow();
  };

  return (
    <article
      className="apple-card"
      style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        {/* Subtle Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem',
          }}
        >
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              color: '#e85d04',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {product.tag}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#6e6e73' }}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        {/* Clean Studio Image Stage */}
        <div
          onClick={() => onViewDetails(product.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onViewDetails(product.id);
          }}
          style={{
            background: '#f5f5f7',
            borderRadius: '1.15rem',
            aspectRatio: '4 / 3',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            marginBottom: '1.25rem',
          }}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="apple-card-img"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        {/* Title & Tagline */}
        <h3
          className="font-display"
          style={{
            fontSize: '1.28rem',
            fontWeight: 600,
            color: '#1d1d1f',
            marginBottom: '0.3rem',
          }}
        >
          {product.name}
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#6e6e73', minHeight: '2.4rem' }}>
          {product.tagline}
        </p>

        {/* Available Colors */}
        <div style={{ marginTop: '0.9rem' }}>
          <div style={{ fontSize: '0.73rem', color: '#6e6e73', marginBottom: '0.4rem' }}>
            Finish: <strong style={{ color: '#1d1d1f', fontWeight: 500 }}>{colorObj.name}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={`Select color ${c.name}`}
                onClick={() => setSelectedColorIdx(idx)}
                style={{
                  width: '1.25rem',
                  height: '1.25rem',
                  borderRadius: '9999px',
                  backgroundColor: c.hex,
                  border:
                    idx === selectedColorIdx
                      ? '2px solid #1d1d1f'
                      : '1px solid rgba(0,0,0,0.2)',
                  outline: idx === selectedColorIdx ? '2px solid #ffffff' : 'none',
                  outlineOffset: '-3px',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>

        {/* Storage Options */}
        <div style={{ marginTop: '0.95rem' }}>
          <div style={{ fontSize: '0.73rem', color: '#6e6e73', marginBottom: '0.4rem' }}>
            Storage
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {product.storageOptions.map((opt, idx) => (
              <button
                key={opt.size}
                type="button"
                onClick={() => setSelectedStorageIdx(idx)}
                className={`pill-option ${idx === selectedStorageIdx ? 'active' : ''}`}
              >
                {opt.size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price & Action Buttons */}
      <div
        style={{
          marginTop: '1.35rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '0.55rem',
            marginBottom: '0.95rem',
          }}
        >
          <span
            className="price-inr font-display"
            style={{ fontSize: '1.32rem', fontWeight: 700, color: '#1d1d1f' }}
          >
            {formatINR(storageObj.price)}
          </span>
          {storageObj.mrp > storageObj.price && (
            <span
              className="price-inr"
              style={{
                fontSize: '0.84rem',
                color: '#86868b',
                textDecoration: 'line-through',
              }}
            >
              {formatINR(storageObj.mrp)}
            </span>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-primary-dark"
            style={{ padding: '0.66rem 0.75rem', fontSize: '0.83rem' }}
          >
            Add to Cart
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="btn-accent-orange"
            style={{ padding: '0.66rem 0.75rem', fontSize: '0.83rem' }}
          >
            Buy Now
          </button>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(product.id)}
          style={{
            width: '100%',
            marginTop: '0.55rem',
            background: 'transparent',
            border: 'none',
            padding: '0.45rem',
            fontSize: '0.83rem',
            fontWeight: 500,
            color: '#1d1d1f',
            cursor: 'pointer',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          View Details
        </button>
      </div>
    </article>
  );
}
