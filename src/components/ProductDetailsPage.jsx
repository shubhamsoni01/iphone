import { useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailsPage({ productId, onBack, onBuyNow }) {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const { addToCart, openDrawer } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedStorageIdx, setSelectedStorageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const selectedColor = product.colors[selectedColorIdx];
  const selectedStorage = product.storageOptions[selectedStorageIdx];
  const totalPrice = selectedStorage.price * quantity;

  const handleAddToCart = () => {
    addToCart(product.id, selectedStorage.size, selectedColor.name, quantity);
    openDrawer();
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedStorage.size, selectedColor.name, quantity);
    onBuyNow();
  };

  return (
    <div className="page-enter" style={{ background: '#ffffff', paddingBottom: '5.5rem' }}>
      <div className="container-apple" style={{ paddingTop: '2rem', paddingBottom: '3.5rem' }}>
        <button
          type="button"
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'none',
            border: 'none',
            color: '#6e6e73',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            marginBottom: '2rem',
          }}
        >
          <ArrowLeft size={16} />
          Back to iPhone Lineup
        </button>

        <div className="pdp-grid">
          {/* Left: Gallery */}
          <div>
            <div
              style={{
                background: '#f5f5f7',
                borderRadius: '1.5rem',
                aspectRatio: '4 / 3',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <img
                src={product.images[activeImageIdx]}
                alt={`${product.name} view ${activeImageIdx + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'opacity 0.25s ease',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  style={{
                    width: '5.5rem',
                    height: '4.25rem',
                    borderRadius: '0.85rem',
                    overflow: 'hidden',
                    background: '#f5f5f7',
                    border:
                      idx === activeImageIdx
                        ? '2px solid #1d1d1f'
                        : '1px solid rgba(0,0,0,0.08)',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Configuration & Purchase */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#e85d04',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {product.tag}
              </span>
              <h1
                className="font-display"
                style={{
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)',
                  fontWeight: 700,
                  color: '#1d1d1f',
                  marginTop: '0.25rem',
                }}
              >
                {product.name}
              </h1>
              <p style={{ color: '#6e6e73', marginTop: '0.5rem', fontSize: '0.96rem', lineHeight: 1.6 }}>
                {product.description}
              </p>
            </div>

            {/* Price & Stock */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                paddingBottom: '1.1rem',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem' }}>
                <span className="price-inr font-display" style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1d1d1f' }}>
                  {formatINR(selectedStorage.price)}
                </span>
                {selectedStorage.mrp > selectedStorage.price && (
                  <span
                    className="price-inr"
                    style={{ fontSize: '1rem', color: '#86868b', textDecoration: 'line-through' }}
                  >
                    {formatINR(selectedStorage.mrp)}
                  </span>
                )}
              </div>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: '#15803d',
                  background: '#f0fdf4',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '9999px',
                }}
              >
                <Check size={14} />
                In Stock ({product.stockCount} units available)
              </span>
            </div>

            {/* Color Picker */}
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1d1d1f', marginBottom: '0.6rem' }}>
                Finish — <span style={{ color: '#6e6e73', fontWeight: 400 }}>{selectedColor.name}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Color ${c.name}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '9999px',
                      border:
                        idx === selectedColorIdx
                          ? '1.5px solid #1d1d1f'
                          : '1px solid rgba(0,0,0,0.14)',
                      background: '#ffffff',
                      cursor: 'pointer',
                      fontSize: '0.83rem',
                      color: '#1d1d1f',
                    }}
                  >
                    <span
                      style={{
                        width: '0.9rem',
                        height: '0.9rem',
                        borderRadius: '9999px',
                        backgroundColor: c.hex,
                        border: '1px solid rgba(0,0,0,0.2)',
                      }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Storage Picker */}
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1d1d1f', marginBottom: '0.6rem' }}>
                Storage Capacity
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))', gap: '0.6rem' }}>
                {product.storageOptions.map((opt, idx) => (
                  <button
                    key={opt.size}
                    type="button"
                    onClick={() => setSelectedStorageIdx(idx)}
                    style={{
                      padding: '0.8rem',
                      borderRadius: '0.85rem',
                      border:
                        idx === selectedStorageIdx
                          ? '2px solid #1d1d1f'
                          : '1px solid rgba(0,0,0,0.14)',
                      background: idx === selectedStorageIdx ? '#f5f5f7' : '#ffffff',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', color: '#1d1d1f' }}>
                      {opt.size}
                    </div>
                    <div className="price-inr" style={{ fontSize: '0.8rem', color: '#6e6e73', marginTop: '0.15rem' }}>
                      {formatINR(opt.price)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem', marginTop: '0.25rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid rgba(0,0,0,0.16)',
                  borderRadius: '9999px',
                  padding: '0.25rem 0.45rem',
                  gap: '0.75rem',
                }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '0.35rem',
                    cursor: 'pointer',
                    color: '#1d1d1f',
                  }}
                >
                  <Minus size={15} />
                </button>
                <span style={{ fontWeight: 600, fontSize: '0.95rem', minWidth: '1.2rem', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '0.35rem',
                    cursor: 'pointer',
                    color: '#1d1d1f',
                  }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-primary-dark"
                style={{ flex: 1, minWidth: '150px' }}
              >
                Add to Cart — {formatINR(totalPrice)}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn-accent-orange"
                style={{ flex: 1, minWidth: '140px' }}
              >
                Buy Now
              </button>
            </div>

            {/* Delivery & Warranty Highlights */}
            <div
              style={{
                background: '#f5f5f7',
                borderRadius: '1rem',
                padding: '1rem 1.15rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                fontSize: '0.85rem',
                color: '#1d1d1f',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Truck size={16} color="#e85d04" />
                Complimentary insured delivery across India.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <ShieldCheck size={16} color="#e85d04" />
                Brand new factory-sealed unit with GST invoice.
              </div>
            </div>

            {/* Specifications Table */}
            <div style={{ marginTop: '0.5rem' }}>
              <h2 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.85rem' }}>
                Technical Specifications
              </h2>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                {Object.entries(product.specs).map(([key, val]) => (
                  <div
                    key={key}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px 1fr',
                      gap: '1rem',
                      padding: '0.75rem 0',
                      borderBottom: '1px solid rgba(0,0,0,0.06)',
                      fontSize: '0.87rem',
                    }}
                  >
                    <span style={{ color: '#6e6e73', fontWeight: 500 }}>{key}</span>
                    <span style={{ color: '#1d1d1f' }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Add to Cart Bar */}
      <div className="pdp-sticky-mobile">
        <div>
          <div style={{ fontSize: '0.78rem', color: '#6e6e73' }}>
            {product.name} ({selectedStorage.size})
          </div>
          <div className="price-inr font-display" style={{ fontSize: '1.08rem', fontWeight: 700, color: '#1d1d1f' }}>
            {formatINR(totalPrice)}
          </div>
        </div>
        <button type="button" onClick={handleAddToCart} className="btn-primary-dark" style={{ padding: '0.7rem 1.35rem' }}>
          Add to Cart
        </button>
      </div>

      <style>{`
        .pdp-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }
        @media (min-width: 900px) {
          .pdp-grid {
            grid-template-columns: 1fr 1fr;
            gap: 3.5rem;
            align-items: start;
          }
        }
      `}</style>
    </div>
  );
}
