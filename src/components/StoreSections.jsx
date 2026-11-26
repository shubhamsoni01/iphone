import { useState } from 'react';
import { ChevronDown, ShieldCheck, Star, Truck, Award, Headphones, Send, CheckCircle2 } from 'lucide-react';
import { FAQS, PRODUCTS, REVIEWS, SPECIAL_OFFERS, formatINR } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function HighlightsSection({ onViewDetails }) {
  const [ref, isVisible] = useScrollReveal();
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  const latestArrivals = PRODUCTS.filter((p) => p.latestArrival);

  return (
    <section className="section-apple" style={{ background: '#ffffff' }}>
      <div ref={ref} className={`container-apple reveal ${isVisible ? 'is-visible' : ''}`}>
        {/* Best Selling */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', fontWeight: 700, marginBottom: '1.5rem' }}>
            Best Selling iPhones
          </h2>
          <div className="highlight-grid">
            {bestSellers.map((p) => (
              <div
                key={p.id}
                onClick={() => onViewDetails(p.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onViewDetails(p.id)}
                className="apple-card"
                style={{ padding: '1.25rem', cursor: 'pointer', display: 'flex', gap: '1rem', alignItems: 'center' }}
              >
                <img
                  src={p.images[0]}
                  alt={p.name}
                  style={{ width: '5.5rem', height: '5.5rem', borderRadius: '0.85rem', background: '#f5f5f7', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e85d04' }}>BEST SELLER</div>
                  <div className="font-display" style={{ fontWeight: 600, fontSize: '1.05rem', color: '#1d1d1f' }}>{p.name}</div>
                  <div className="price-inr" style={{ fontSize: '0.88rem', color: '#6e6e73', marginTop: '0.2rem' }}>
                    From {formatINR(p.storageOptions[0].price)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Arrivals */}
        <div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', fontWeight: 700, marginBottom: '1.5rem' }}>
            Latest Arrivals
          </h2>
          <div className="highlight-grid">
            {latestArrivals.map((p) => (
              <div
                key={p.id}
                onClick={() => onViewDetails(p.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onViewDetails(p.id)}
                className="apple-card"
                style={{ padding: '1.25rem', cursor: 'pointer', display: 'flex', gap: '1rem', alignItems: 'center' }}
              >
                <img
                  src={p.images[0]}
                  alt={p.name}
                  style={{ width: '5.5rem', height: '5.5rem', borderRadius: '0.85rem', background: '#f5f5f7', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#1d1d1f' }}>NEW</div>
                  <div className="font-display" style={{ fontWeight: 600, fontSize: '1.05rem', color: '#1d1d1f' }}>{p.name}</div>
                  <div className="price-inr" style={{ fontSize: '0.88rem', color: '#6e6e73', marginTop: '0.2rem' }}>
                    From {formatINR(p.storageOptions[0].price)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .highlight-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 768px) {
          .highlight-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
}

export function SpecialOffersSection() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="offers" className="section-apple" style={{ background: '#f5f5f7' }}>
      <div ref={ref} className={`container-apple reveal ${isVisible ? 'is-visible' : ''}`}>
        <div style={{ marginBottom: '2.25rem' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 700 }}>
            Special Offers
          </h2>
          <p style={{ color: '#6e6e73', marginTop: '0.35rem' }}>
            Transparent savings and flexible payment options at checkout.
          </p>
        </div>

        <div className="offers-grid">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              style={{
                background: '#ffffff',
                borderRadius: '1.35rem',
                padding: '1.75rem',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 600, color: '#e85d04', textTransform: 'uppercase' }}>
                {offer.badge}
              </span>
              <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 600, marginTop: '0.45rem', marginBottom: '0.5rem' }}>
                {offer.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#6e6e73', lineHeight: 1.6, marginBottom: '1rem' }}>
                {offer.description}
              </p>
              <div style={{ fontSize: '0.8rem', fontWeight: 500, color: '#1d1d1f' }}>
                {offer.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .offers-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 768px) {
          .offers-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
}

export function WhyShopWithUsSection() {
  const [ref, isVisible] = useScrollReveal();
  const items = [
    { icon: ShieldCheck, title: 'Genuine Devices', desc: 'Brand new, factory-sealed devices with valid GST invoice.' },
    { icon: Truck, title: 'Express Delivery', desc: 'Complimentary insured shipping across major Indian cities.' },
    { icon: Award, title: 'Transparent Pricing', desc: 'Clear INR pricing with no hidden fees at checkout.' },
    { icon: Headphones, title: 'Dedicated Support', desc: 'Responsive assistance from order placement to delivery.' },
  ];

  return (
    <section id="about" className="section-apple" style={{ background: '#ffffff' }}>
      <div ref={ref} className={`container-apple reveal ${isVisible ? 'is-visible' : ''}`}>
        <div style={{ maxWidth: '600px', marginBottom: '2.5rem' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 700 }}>
            Why Shop With Us?
          </h2>
          <p style={{ color: '#6e6e73', marginTop: '0.4rem' }}>
            Designed around trust, speed, and a seamless online shopping experience.
          </p>
        </div>

        <div className="why-grid">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  background: '#f5f5f7',
                  borderRadius: '1.25rem',
                  padding: '1.65rem',
                }}
              >
                <Icon size={24} color="#e85d04" style={{ marginBottom: '0.9rem' }} />
                <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6e6e73', lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .why-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 640px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .why-grid { grid-template-columns: repeat(4, 1fr); } }
      `}</style>
    </section>
  );
}

export function ReviewsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="section-apple" style={{ background: '#f5f5f7' }}>
      <div ref={ref} className={`container-apple reveal ${isVisible ? 'is-visible' : ''}`}>
        {/* Reviews */}
        <div style={{ marginBottom: '4.5rem' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', fontWeight: 700, marginBottom: '2rem' }}>
            Customer Reviews
          </h2>
          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <div
                key={r.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '1.25rem',
                  padding: '1.65rem',
                  border: '1px solid rgba(0,0,0,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.85rem' }}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="#e85d04" color="#e85d04" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: '#1d1d1f', lineHeight: 1.6 }}>
                    &ldquo;{r.comment}&rdquo;
                  </p>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#6e6e73' }}>
                  <strong style={{ color: '#1d1d1f' }}>{r.name}</strong> • {r.city}
                  <div style={{ marginTop: '0.15rem' }}>{r.model}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', fontWeight: 700, marginBottom: '1.5rem', textAlign: 'center' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    background: '#ffffff',
                    borderRadius: '1rem',
                    border: '1px solid rgba(0,0,0,0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.15rem 1.35rem',
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '0.98rem',
                      fontWeight: 600,
                      color: '#1d1d1f',
                    }}
                  >
                    {faq.q}
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.35rem 1.2rem', fontSize: '0.9rem', color: '#6e6e73', lineHeight: 1.6 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .reviews-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 768px) {
          .reviews-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
}

export function ContactAndFooter() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send message.');
      setStatus({ loading: false, error: '', success: `${data.message} (Ticket: ${data.ticketId})` });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, error: err.message, success: '' });
    }
  };

  return (
    <>
      <section id="contact" className="section-apple" style={{ background: '#ffffff' }}>
        <div className="container-apple">
          <div className="contact-split">
            <div>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', fontWeight: 700, marginBottom: '0.75rem' }}>
                Get in Touch
              </h2>
              <p style={{ color: '#6e6e73', maxWidth: '420px', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Questions about stock availability, delivery timelines, or bulk orders? Send us a message.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.92rem', color: '#1d1d1f' }}>
                <div><strong>Email:</strong> support@iphonestore.in</div>
                <div><strong>Hours:</strong> Mon – Sun, 10:00 AM – 8:00 PM IST</div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                background: '#f5f5f7',
                borderRadius: '1.35rem',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem',
              }}
            >
              {status.error && (
                <div style={{ color: '#b91c1c', fontSize: '0.85rem' }}>{status.error}</div>
              )}
              {status.success && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#15803d', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} />
                  {status.success}
                </div>
              )}
              <input
                type="text"
                required
                placeholder="Your Name"
                className="apple-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="apple-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                rows={3}
                required
                placeholder="How can we help?"
                className="apple-input"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" disabled={status.loading} className="btn-primary-dark">
                <Send size={15} />
                {status.loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        <style>{`
          .contact-split {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2.5rem;
            align-items: center;
          }
          @media (min-width: 860px) {
            .contact-split { grid-template-columns: 1fr 1.1fr; gap: 4rem; }
          }
        `}</style>
      </section>

      <footer
        style={{
          background: '#f5f5f7',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          padding: '2.25rem 0',
          fontSize: '0.82rem',
          color: '#6e6e73',
        }}
      >
        <div
          className="container-apple"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>&copy; {new Date().getFullYear()} iPhone Store. All rights reserved.</div>
          <div>Prices in Indian Rupees (₹) inclusive of all taxes.</div>
        </div>
      </footer>
    </>
  );
}
