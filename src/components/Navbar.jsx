import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', target: '#home' },
  { label: 'iPhone', target: '#iphone' },
  { label: 'Offers', target: '#offers' },
  { label: 'About', target: '#about' },
  { label: 'Contact', target: '#contact' },
];

export default function Navbar({ onNavigateHome, onSearchQuery, searchQuery }) {
  const { itemCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (target) => {
    setMobileOpen(false);
    onNavigateHome(target);
  };

  return (
    <header className="apple-nav">
      <div
        className="container-apple"
        style={{
          height: '3.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Minimal Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            textDecoration: 'none',
            color: '#1d1d1f',
          }}
        >
          <span
            style={{
              width: '1.75rem',
              height: '1.75rem',
              borderRadius: '0.45rem',
              background: '#1d1d1f',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" rx="3" />
              <line x1="10" y1="5" x2="14" y2="5" />
            </svg>
          </span>
          <span className="font-display" style={{ fontSize: '1.05rem', fontWeight: 600 }}>
            iPhone Store
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Main Navigation"
          className="nav-desktop-links"
          style={{ display: 'none', alignItems: 'center', gap: '2rem' }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.target}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.target);
              }}
              style={{
                fontSize: '0.84rem',
                fontWeight: 400,
                color: '#1d1d1f',
                textDecoration: 'none',
                opacity: 0.84,
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.84')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Icons: Search, Cart, Mobile Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            type="button"
            aria-label="Search iPhones"
            onClick={() => setSearchOpen((prev) => !prev)}
            style={{
              background: 'none',
              border: 'none',
              color: '#1d1d1f',
              padding: '0.4rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Search size={18} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            aria-label={`Open shopping cart (${itemCount} items)`}
            onClick={openDrawer}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              color: '#1d1d1f',
              padding: '0.4rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
            {itemCount > 0 && (
              <span
                data-testid="cart-badge"
                style={{
                  position: 'absolute',
                  top: '0px',
                  right: '-2px',
                  minWidth: '1.1rem',
                  height: '1.1rem',
                  padding: '0 0.28rem',
                  borderRadius: '9999px',
                  background: '#e85d04',
                  color: '#ffffff',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="nav-mobile-toggle"
            style={{
              background: 'none',
              border: 'none',
              color: '#1d1d1f',
              padding: '0.4rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div
          style={{
            borderTop: '1px solid rgba(0,0,0,0.06)',
            background: '#ffffff',
            padding: '0.85rem 0',
          }}
        >
          <div
            className="container-apple"
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <Search size={16} color="#6e6e73" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => {
                onSearchQuery(e.target.value);
                onNavigateHome('#iphone');
              }}
              placeholder="Search iPhone 17 Pro Max, iPhone 16, 256GB..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '0.95rem',
                color: '#1d1d1f',
                background: 'transparent',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '0.8rem',
                  color: '#6e6e73',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              style={{
                background: 'none',
                border: 'none',
                color: '#1d1d1f',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <div
        className="nav-mobile-drawer"
        style={{
          maxHeight: mobileOpen ? '320px' : '0px',
          opacity: mobileOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.3s ease, opacity 0.25s ease',
          background: '#ffffff',
          borderTop: mobileOpen ? '1px solid rgba(0,0,0,0.06)' : 'none',
        }}
      >
        <div
          className="container-apple"
          style={{
            display: 'flex',
            flexDirection: 'column',
            paddingTop: '0.75rem',
            paddingBottom: '1.25rem',
            gap: '0.25rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.target}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.target);
              }}
              style={{
                padding: '0.7rem 0.25rem',
                fontSize: '1rem',
                fontWeight: 500,
                color: '#1d1d1f',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(0,0,0,0.05)',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop-links { display: flex !important; }
          .nav-mobile-toggle, .nav-mobile-drawer { display: none !important; }
        }
      `}</style>
    </header>
  );
}
