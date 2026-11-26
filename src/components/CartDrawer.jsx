import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onCheckout, onExplore }) {
  const {
    items,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    updateVariant,
    removeFromCart,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={closeDrawer}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#1d1d1f' }}>
            Your Bag
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            style={{
              background: '#f5f5f7',
              border: 'none',
              borderRadius: '9999px',
              width: '2rem',
              height: '2rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#1d1d1f',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Cart Items or Empty State */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {items.length === 0 ? (
            <div
              style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '2rem 1rem',
              }}
            >
              <div
                style={{
                  width: '3.75rem',
                  height: '3.75rem',
                  borderRadius: '9999px',
                  background: '#f5f5f7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6e6e73',
                  marginBottom: '1rem',
                }}
              >
                <ShoppingBag size={24} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 600, color: '#1d1d1f' }}>
                Your bag is empty.
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#6e6e73', marginTop: '0.35rem', marginBottom: '1.35rem' }}>
                Explore the latest iPhone lineup and add your favorite model.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onExplore();
                }}
                className="btn-primary-dark"
              >
                Explore iPhones
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                return (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      gap: '0.9rem',
                      paddingBottom: '1.15rem',
                      borderBottom: '1px solid rgba(0,0,0,0.07)',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '4.75rem',
                        height: '4.75rem',
                        borderRadius: '0.75rem',
                        background: '#f5f5f7',
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <h4 className="font-display" style={{ fontSize: '0.96rem', fontWeight: 600, color: '#1d1d1f' }}>
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => removeFromCart(item.key)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#86868b',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {/* Storage & Color selectors inside Cart */}
                      {product && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                          <select
                            aria-label="Change storage"
                            value={item.storage}
                            onChange={(e) => updateVariant(item.key, e.target.value, item.color)}
                            style={{
                              fontSize: '0.75rem',
                              padding: '0.2rem 0.4rem',
                              borderRadius: '0.4rem',
                              border: '1px solid rgba(0,0,0,0.14)',
                              background: '#ffffff',
                            }}
                          >
                            {product.storageOptions.map((s) => (
                              <option key={s.size} value={s.size}>
                                {s.size}
                              </option>
                            ))}
                          </select>

                          <select
                            aria-label="Change color"
                            value={item.color}
                            onChange={(e) => updateVariant(item.key, item.storage, e.target.value)}
                            style={{
                              fontSize: '0.75rem',
                              padding: '0.2rem 0.4rem',
                              borderRadius: '0.4rem',
                              border: '1px solid rgba(0,0,0,0.14)',
                              background: '#ffffff',
                            }}
                          >
                            {product.colors.map((c) => (
                              <option key={c.name} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginTop: '0.75rem',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            border: '1px solid rgba(0,0,0,0.14)',
                            borderRadius: '9999px',
                            gap: '0.5rem',
                            padding: '0.15rem 0.4rem',
                          }}
                        >
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(item.key, -1)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(item.key, 1)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <span className="price-inr font-display" style={{ fontWeight: 600, fontSize: '0.96rem', color: '#1d1d1f' }}>
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderTop: '1px solid rgba(0,0,0,0.08)',
              background: '#fafafa',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#6e6e73', marginBottom: '0.35rem' }}>
              <span>Subtotal</span>
              <span className="price-inr">{formatINR(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#6e6e73', marginBottom: '0.75rem' }}>
              <span>Shipping</span>
              <span style={{ color: '#15803d', fontWeight: 500 }}>FREE</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.08rem',
                fontWeight: 700,
                color: '#1d1d1f',
                paddingTop: '0.65rem',
                borderTop: '1px solid rgba(0,0,0,0.08)',
                marginBottom: '1rem',
              }}
            >
              <span>Total</span>
              <span className="price-inr font-display">{formatINR(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onCheckout();
              }}
              className="btn-accent-orange"
              style={{ width: '100%', padding: '0.9rem' }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
