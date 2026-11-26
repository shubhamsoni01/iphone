import { useState } from 'react';
import { AlertCircle, ArrowLeft, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
};

export default function CheckoutPage({ onBack, onOrderSuccess }) {
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (form.fullName.trim().length < 2) nextErrors.fullName = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.address.trim().length < 8) {
      nextErrors.address = 'Enter your complete delivery address.';
    }
    if (form.city.trim().length < 2) nextErrors.city = 'Enter your city.';
    if (form.state.trim().length < 2) nextErrors.state = 'Enter your state.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePayNow = async (e) => {
    e.preventDefault();
    setApiError('');

    if (items.length === 0) {
      setApiError('Your shopping bag is empty.');
      return;
    }

    if (!validate()) return;

    if (!window.Razorpay) {
      setApiError('Razorpay Checkout SDK could not be loaded. Please check your internet connection.');
      return;
    }

    setLoading(true);
    try {
      const payloadItems = items.map((i) => ({
        productId: i.productId,
        storage: i.storage,
        color: i.color,
        quantity: i.quantity,
      }));

      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items: payloadItems,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Failed to create payment order.');
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'iPhone Store',
        description: `Order for ${items.length} item(s)`,
        order_id: orderData.razorpayOrderId,
        prefill: {
          name: form.fullName.trim(),
          email: form.email.trim(),
          contact: form.mobile.trim(),
        },
        theme: {
          color: '#e85d04',
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setApiError('Payment was cancelled. No amount was charged.');
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customer: form,
                items: payloadItems,
              }),
            });

            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              throw new Error(verifyData.error || 'Payment verification failed.');
            }

            clearCart();
            onOrderSuccess(verifyData.order);
          } catch (verifyErr) {
            setApiError(verifyErr.message || 'Payment verification failed.');
          } finally {
            setLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setLoading(false);
        setApiError(resp?.error?.description || 'Payment failed. Please try another method.');
      });
      rzp.open();
    } catch (err) {
      setLoading(false);
      setApiError(err.message || 'Unable to process payment.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="container-apple page-enter" style={{ padding: '5rem 1.25rem', textAlign: 'center' }}>
        <h1 className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700, color: '#1d1d1f' }}>
          Your bag is empty
        </h1>
        <p style={{ color: '#6e6e73', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
          Add an iPhone to your bag before proceeding to checkout.
        </p>
        <button type="button" onClick={onBack} className="btn-primary-dark">
          Return to Store
        </button>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ background: '#f5f5f7', minHeight: '85vh', padding: '2.5rem 0 5rem' }}>
      <div className="container-apple">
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
            marginBottom: '1.5rem',
          }}
        >
          <ArrowLeft size={16} />
          Back to Shopping
        </button>

        <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 700, marginBottom: '2rem' }}>
          Checkout
        </h1>

        <div className="checkout-grid">
          {/* Left: Delivery Details & Payment Methods */}
          <form
            onSubmit={handlePayNow}
            noValidate
            style={{
              background: '#ffffff',
              borderRadius: '1.35rem',
              padding: '1.75rem',
              border: '1px solid rgba(0,0,0,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
            }}
          >
            <h2 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
              Delivery Details
            </h2>

            {apiError && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '0.9rem 1rem',
                  borderRadius: '0.85rem',
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#991b1b',
                  fontSize: '0.88rem',
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                <span>{apiError}</span>
              </div>
            )}

            <div>
              <label htmlFor="chk-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                Full Name *
              </label>
              <input
                id="chk-name"
                type="text"
                className={`apple-input ${errors.fullName ? 'has-error' : ''}`}
                placeholder="e.g. Aarav Mehta"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              {errors.fullName && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.fullName}</span>}
            </div>

            <div className="two-col">
              <div>
                <label htmlFor="chk-mobile" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                  Mobile Number *
                </label>
                <input
                  id="chk-mobile"
                  type="tel"
                  maxLength={10}
                  className={`apple-input ${errors.mobile ? 'has-error' : ''}`}
                  placeholder="10-digit mobile number"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })}
                />
                {errors.mobile && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.mobile}</span>}
              </div>

              <div>
                <label htmlFor="chk-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                  Email *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  className={`apple-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.email}</span>}
              </div>
            </div>

            <div>
              <label htmlFor="chk-address" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                Complete Delivery Address *
              </label>
              <textarea
                id="chk-address"
                rows={2}
                className={`apple-input ${errors.address ? 'has-error' : ''}`}
                placeholder="House/Flat No., Building, Street, Landmark"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              {errors.address && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.address}</span>}
            </div>

            <div className="three-col">
              <div>
                <label htmlFor="chk-city" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                  City *
                </label>
                <input
                  id="chk-city"
                  type="text"
                  className={`apple-input ${errors.city ? 'has-error' : ''}`}
                  placeholder="Mumbai"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
                {errors.city && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.city}</span>}
              </div>

              <div>
                <label htmlFor="chk-state" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                  State *
                </label>
                <input
                  id="chk-state"
                  type="text"
                  className={`apple-input ${errors.state ? 'has-error' : ''}`}
                  placeholder="Maharashtra"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                />
                {errors.state && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.state}</span>}
              </div>

              <div>
                <label htmlFor="chk-pin" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                  PIN Code *
                </label>
                <input
                  id="chk-pin"
                  type="text"
                  maxLength={6}
                  className={`apple-input ${errors.pinCode ? 'has-error' : ''}`}
                  placeholder="400001"
                  value={form.pinCode}
                  onChange={(e) => setForm({ ...form, pinCode: e.target.value.replace(/\D/g, '') })}
                />
                {errors.pinCode && <span style={{ color: '#dc2626', fontSize: '0.78rem' }}>{errors.pinCode}</span>}
              </div>
            </div>

            {/* Razorpay Supported Payment Methods */}
            <div
              style={{
                marginTop: '0.5rem',
                padding: '1rem',
                borderRadius: '0.9rem',
                background: '#f5f5f7',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                <CreditCard size={16} color="#e85d04" />
                Razorpay Secure Payment (Test Mode)
              </div>
              <p style={{ fontSize: '0.82rem', color: '#6e6e73', lineHeight: 1.5 }}>
                Supports UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and
                EMI. All payments are verified server-side before order confirmation.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-accent-orange"
              style={{ width: '100%', padding: '0.95rem', fontSize: '0.98rem', marginTop: '0.25rem' }}
            >
              <Lock size={16} />
              {loading ? 'Initiating Secure Payment...' : `Pay ${formatINR(subtotal)} with Razorpay`}
            </button>
          </form>

          {/* Right: Order Summary */}
          <aside
            style={{
              background: '#ffffff',
              borderRadius: '1.35rem',
              padding: '1.75rem',
              border: '1px solid rgba(0,0,0,0.06)',
              position: 'sticky',
              top: '5rem',
            }}
          >
            <h2 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.15rem' }}>
              Order Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.25rem' }}>
              {items.map((item) => (
                <div key={item.key} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '3.5rem',
                      height: '3.5rem',
                      borderRadius: '0.6rem',
                      background: '#f5f5f7',
                      objectFit: 'cover',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1d1d1f' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6e6e73' }}>
                      {item.storage} • {item.color} × {item.quantity}
                    </div>
                  </div>
                  <div className="price-inr" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    {formatINR(item.unitPrice * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#6e6e73' }}>
                <span>Subtotal</span>
                <span className="price-inr">{formatINR(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#6e6e73' }}>
                <span>Insured Delivery</span>
                <span style={{ color: '#15803d', fontWeight: 500 }}>FREE</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#1d1d1f',
                  paddingTop: '0.65rem',
                  marginTop: '0.35rem',
                  borderTop: '1px solid rgba(0,0,0,0.08)',
                }}
              >
                <span>Total (INR)</span>
                <span className="price-inr font-display">{formatINR(subtotal)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '1.1rem', fontSize: '0.78rem', color: '#6e6e73' }}>
              <ShieldCheck size={15} color="#e85d04" />
              256-bit SSL encrypted checkout via Razorpay
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
          align-items: start;
        }
        .two-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        .three-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .two-col { grid-template-columns: 1fr 1fr; }
          .three-col { grid-template-columns: 1fr 1fr 1fr; }
        }
        @media (min-width: 960px) {
          .checkout-grid { grid-template-columns: 1.35fr 0.85fr; }
        }
      `}</style>
    </div>
  );
}
