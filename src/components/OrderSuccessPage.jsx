import { CheckCircle2 } from 'lucide-react';
import { formatINR } from '../data/products';

export default function OrderSuccessPage({ order, onContinueShopping }) {
  if (!order) return null;

  return (
    <div className="page-enter" style={{ background: '#f5f5f7', minHeight: '85vh', padding: '4rem 1.25rem' }}>
      <div
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          background: '#ffffff',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          border: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <CheckCircle2 size={48} color="#15803d" style={{ margin: '0 auto 0.85rem' }} />
          <h1 className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700, color: '#1d1d1f' }}>
            Order Confirmed
          </h1>
          <p style={{ color: '#6e6e73', marginTop: '0.4rem', fontSize: '0.95rem' }}>
            Thank you, {order.customer.fullName}. Your payment has been verified and your order is being prepared.
          </p>
        </div>

        <div
          style={{
            background: '#f5f5f7',
            borderRadius: '1rem',
            padding: '1rem 1.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.85rem',
            marginBottom: '1.75rem',
            fontSize: '0.85rem',
          }}
        >
          <div>
            <div style={{ color: '#6e6e73' }}>Order ID</div>
            <div style={{ fontWeight: 600, color: '#1d1d1f' }}>{order.orderId}</div>
          </div>
          <div>
            <div style={{ color: '#6e6e73' }}>Payment ID</div>
            <div style={{ fontWeight: 600, color: '#1d1d1f' }}>{order.razorpayPaymentId}</div>
          </div>
          <div>
            <div style={{ color: '#6e6e73' }}>Total Paid</div>
            <div className="price-inr" style={{ fontWeight: 700, color: '#1d1d1f' }}>
              {formatINR(order.total)}
            </div>
          </div>
        </div>

        <h2 className="font-display" style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.85rem' }}>
          Items Ordered
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
          {order.items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid rgba(0,0,0,0.06)',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{item.name}</div>
                <div style={{ color: '#6e6e73', fontSize: '0.8rem' }}>
                  {item.storage} • {item.color} × {item.quantity}
                </div>
              </div>
              <div className="price-inr" style={{ fontWeight: 600 }}>
                {formatINR(item.lineTotal)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: '0.86rem', color: '#6e6e73', marginBottom: '2rem', lineHeight: 1.6 }}>
          <strong style={{ color: '#1d1d1f' }}>Delivery Address:</strong> {order.customer.address},{' '}
          {order.customer.city}, {order.customer.state} - {order.customer.pinCode}
        </div>

        <button
          type="button"
          onClick={onContinueShopping}
          className="btn-primary-dark"
          style={{ width: '100%', padding: '0.9rem' }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
