import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supermarketData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketGallery() {
  const { gallery, brand } = supermarketData;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + gallery.items.length) % gallery.items.length,
    );
  }, [gallery.items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % gallery.items.length,
    );
  }, [gallery.items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, close, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? gallery.items[selectedIndex] : null;

  return (
    <SupermarketLayout headerVariant="light">
      <SeoHead
        title={gallery.seoTitle}
        description={gallery.seoDescription}
        themeColor={brand.themeColor}
      />

      <section className="sm-gal-hero">
        <PlaceholderBadge label={gallery.badge} />
        <h1>{gallery.headline}</h1>
        <p>{gallery.subtitle}</p>
      </section>

      <RevealSection className="sm-gal-grid">
        {gallery.items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="sm-gal-card"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Inspect ${item.title}`}
          >
            <div className="sm-gal-thumb">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <div className="sm-gal-meta">
              <span className="sm-gal-cat">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.caption}</p>
            </div>
          </button>
        ))}
      </RevealSection>

      <RevealSection
        style={{
          padding: '0 var(--g) 100px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <p className="sm-big" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)', color: 'var(--leaf)' }}>
          See it all in person.
        </p>
        <Link className="sm-btn" to="/supermarket/stores">
          View store locations
        </Link>
      </RevealSection>

      {activePhoto && (
        <div
          className="sm-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={close}
        >
          <div
            className="sm-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm-lightbox-media">
              <img src={activePhoto.image} alt={activePhoto.alt} />
            </div>
            <div className="sm-lightbox-bar">
              <div>
                <h3>{activePhoto.title}</h3>
                <p>{activePhoto.caption}</p>
              </div>
              <div className="sm-lightbox-actions">
                <button type="button" onClick={showPrev} aria-label="Previous photo">
                  Previous
                </button>
                <button type="button" onClick={showNext} aria-label="Next photo">
                  Next
                </button>
                <button
                  type="button"
                  className="sm-lb-close"
                  onClick={close}
                  aria-label="Close gallery view"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </SupermarketLayout>
  );
}
