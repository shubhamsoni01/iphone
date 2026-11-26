import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';

const MODEL_FILTERS = [
  { id: 'all', label: 'All Models' },
  { id: '17', label: 'iPhone 17 Series' },
  { id: '16', label: 'iPhone 16 Series' },
];

const STORAGE_FILTERS = ['All', '128GB', '256GB', '512GB', '1TB'];

const PRICE_FILTERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-100k', label: 'Under ₹1,00,000' },
  { id: '100k-140k', label: '₹1,00,000 – ₹1,40,000' },
  { id: 'above-140k', label: 'Above ₹1,40,000' },
];

export default function ProductCollection({
  searchQuery,
  onClearSearch,
  onViewDetails,
  onBuyNow,
}) {
  const [seriesFilter, setSeriesFilter] = useState('all');
  const [storageFilter, setStorageFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ref, isVisible] = useScrollReveal();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (seriesFilter !== 'all' && product.series !== seriesFilter) return false;

      if (
        storageFilter !== 'All' &&
        !product.storageOptions.some((opt) => opt.size === storageFilter)
      ) {
        return false;
      }

      const minPrice = Math.min(...product.storageOptions.map((o) => o.price));
      if (priceFilter === 'under-100k' && minPrice >= 100000) return false;
      if (priceFilter === '100k-140k' && (minPrice < 100000 || minPrice > 140000)) {
        return false;
      }
      if (priceFilter === 'above-140k' && minPrice <= 140000) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesStorage = product.storageOptions.some((o) =>
          o.size.toLowerCase().includes(q)
        );
        const matchesTag = product.tagline.toLowerCase().includes(q);
        if (!matchesName && !matchesStorage && !matchesTag) return false;
      }

      return true;
    });
  }, [seriesFilter, storageFilter, priceFilter, searchQuery]);

  const resetFilters = () => {
    setSeriesFilter('all');
    setStorageFilter('All');
    setPriceFilter('all');
    onClearSearch();
  };

  return (
    <section
      id="iphone"
      className="section-apple"
      style={{ background: '#f5f5f7' }}
    >
      <div
        ref={ref}
        className={`container-apple reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.65rem)',
                fontWeight: 700,
                color: '#1d1d1f',
              }}
            >
              Explore the Lineup.
            </h2>
            <p style={{ color: '#6e6e73', marginTop: '0.35rem', fontSize: '0.98rem' }}>
              Compare models, finishes, and storage capacities.
            </p>
          </div>

          {(seriesFilter !== 'all' ||
            storageFilter !== 'All' ||
            priceFilter !== 'all' ||
            searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                background: 'none',
                border: 'none',
                color: '#e85d04',
                fontSize: '0.88rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Filter Bar: Model, Storage, Price */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0,0,0,0.06)',
            borderRadius: '1.15rem',
            padding: '1rem 1.25rem',
            marginBottom: '2.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Model Filter */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {MODEL_FILTERS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSeriesFilter(m.id)}
                className={`pill-option ${seriesFilter === m.id ? 'active' : ''}`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Storage & Price Dropdowns */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: '#6e6e73' }}>
              Storage
              <select
                aria-label="Filter by storage"
                value={storageFilter}
                onChange={(e) => setStorageFilter(e.target.value)}
                style={{
                  border: '1px solid rgba(0,0,0,0.14)',
                  borderRadius: '0.55rem',
                  padding: '0.38rem 0.65rem',
                  fontSize: '0.83rem',
                  color: '#1d1d1f',
                  background: '#ffffff',
                }}
              >
                {STORAGE_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: '#6e6e73' }}>
              Price
              <select
                aria-label="Filter by price"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                style={{
                  border: '1px solid rgba(0,0,0,0.14)',
                  borderRadius: '0.55rem',
                  padding: '0.38rem 0.65rem',
                  fontSize: '0.83rem',
                  color: '#1d1d1f',
                  background: '#ffffff',
                }}
              >
                {PRICE_FILTERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: '1.5rem',
              padding: '3.5rem 1.5rem',
              textAlign: 'center',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#1d1d1f' }}>
              No iPhones match your current filters
            </h3>
            <p style={{ color: '#6e6e73', marginTop: '0.4rem', marginBottom: '1.25rem', fontSize: '0.92rem' }}>
              Try clearing your search or selecting another storage or price range.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary-dark">
              Show All Models
            </button>
          </div>
        ) : (
          <div className="collection-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .collection-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 680px) {
          .collection-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .collection-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
