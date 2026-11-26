import { ChevronRight } from 'lucide-react';

export default function Hero({ onShopNow }) {
  return (
    <section
      id="home"
      style={{
        background: '#ffffff',
        paddingTop: '3.5rem',
        paddingBottom: '3rem',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <div
        className="container-apple"
        style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            color: '#e85d04',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          iPhone 17 &amp; iPhone 16 Lineup
        </span>

        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(2.35rem, 5.2vw, 4.1rem)',
            fontWeight: 700,
            lineHeight: 1.07,
            color: '#1d1d1f',
            maxWidth: '760px',
            marginBottom: '1rem',
          }}
        >
          Discover the World of iPhone.
        </h1>

        <p
          style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.32rem)',
            color: '#6e6e73',
            maxWidth: '560px',
            marginBottom: '2rem',
            fontWeight: 400,
          }}
        >
          Experience innovation, elegance and performance.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.9rem',
            marginBottom: '2.75rem',
          }}
        >
          <a href="#iphone" className="btn-primary-dark" style={{ padding: '0.85rem 1.85rem' }}>
            Explore iPhone
          </a>
          <button
            type="button"
            onClick={onShopNow}
            className="btn-outline-clean"
            style={{ padding: '0.85rem 1.75rem' }}
          >
            Shop Now
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Clean Studio Hero Image */}
        <div
          style={{
            width: '100%',
            maxWidth: '940px',
            borderRadius: '1.75rem',
            overflow: 'hidden',
            background: '#ffffff',
          }}
        >
          <img
            src="/images/apple-iphone-17-pro-max.jpg"
            alt="iPhone 17 Pro Max Titanium front and back"
            style={{
              width: '100%',
              maxHeight: '520px',
              objectFit: 'contain',
              display: 'block',
              margin: '0 auto',
            }}
          />
        </div>
      </div>
    </section>
  );
}
