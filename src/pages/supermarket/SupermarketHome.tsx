import { Link } from 'react-router-dom';
import { supermarketData } from '../../data';
import { ArrowRightIcon } from '../../components/BrandEmblems';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketHome() {
  const { home, experience, brand } = supermarketData;

  return (
    <SupermarketLayout>
      <SeoHead
        title={home.seoTitle}
        description={home.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Hero Section */}
      <section className="sm-hero">
        <img
          src={home.hero.image}
          alt={home.hero.alt}
          decoding="async"
          fetchPriority="high"
        />
        <h1>{home.hero.headline}</h1>
        <div className="sm-hero-side">
          <p>{home.hero.subheadline}</p>
          <div className="sm-cta">
            <Link className="sm-btn" to={home.hero.primaryCta.to}>
              {home.hero.primaryCta.label}
            </Link>
            <Link className="sm-btn sm-btn--line" to={home.hero.secondaryCta.to}>
              {home.hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Statement with Inline Produce Medallions */}
      <RevealSection className="sm-intro">
        <p>
          <b>
            {home.intro.badgeLines[0]}
            <br />
            {home.intro.badgeLines[1]}
          </b>
        </p>
        <h2 className="sm-big">
          {home.intro.parts.map((part, idx) =>
            part.type === 'text' ? (
              <span key={idx}>{part.text}</span>
            ) : (
              <i
                key={idx}
                className="sm-intro-pill"
                role="img"
                aria-label={part.alt}
                style={{
                  backgroundImage: `url(${part.image})`,
                  backgroundPosition: part.bgPosition ?? '50% 50%',
                  backgroundSize: part.bgSize ?? 'cover',
                }}
              />
            ),
          )}
        </h2>
      </RevealSection>

      {/* Six Curated Store Zones Expanding Strips */}
      <RevealSection>
        <div className="sm-head-row">
          <h2>{home.zonesPreview.heading}</h2>
          <Link className="sm-btn sm-btn--line" to={home.zonesPreview.ctaTo}>
            {home.zonesPreview.ctaLabel}
          </Link>
        </div>
        <div className="sm-strips">
          {experience.zonesSection.zones.map((zone) => (
            <Link key={zone.id} to={`/supermarket/experience#${zone.id}`}>
              <img
                src={zone.image}
                alt={zone.alt}
                loading="lazy"
                style={{ '--dx': zone.stripOffset ?? '0px' } as React.CSSProperties}
              />
              <b>{zone.shortTitle}</b>
            </Link>
          ))}
        </div>
      </RevealSection>

      {/* Store Interiors & Aisle Preview */}
      <RevealSection className="sm-exp-teaser">
        <img src={home.interiorsPreview.image} alt={home.interiorsPreview.alt} loading="lazy" />
        <div className="sm-exp-teaser-in">
          <h2>{home.interiorsPreview.heading}</h2>
          {home.interiorsPreview.highlights.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* Brand Story & Mission Teaser */}
      <RevealSection className="sm-story-band">
        <div>
          <PlaceholderBadge label={home.storyPreview.badge} />
          <h2>{home.storyPreview.heading}</h2>
        </div>
        <div>
          <p>{home.storyPreview.body}</p>
          <Link className="sm-btn sm-btn--mango" to={home.storyPreview.ctaTo}>
            {home.storyPreview.ctaLabel}
          </Link>
        </div>
      </RevealSection>

      {/* Photo Gallery Preview Strip */}
      <RevealSection className="sm-gal-preview">
        <div className="sm-head-row" style={{ padding: 0 }}>
          <div>
            <h2>{home.galleryPreview.heading}</h2>
            <p style={{ marginTop: 14, maxWidth: '34em' }}>{home.galleryPreview.body}</p>
          </div>
          <Link className="sm-btn" to={home.galleryPreview.ctaTo}>
            {home.galleryPreview.ctaLabel}
          </Link>
        </div>
        <div className="sm-gal-preview-grid">
          {home.galleryPreview.images.map((item) => (
            <Link
              key={item.label}
              to={home.galleryPreview.ctaTo}
              className="sm-gal-preview-card"
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </RevealSection>

      {/* Placeholder Storefront Showcase */}
      <RevealSection className="sm-store-highlight">
        <img
          src={home.storeHighlight.image}
          alt={home.storeHighlight.alt}
          loading="lazy"
        />
        <div className="sm-store-highlight-tx">
          <div>
            <PlaceholderBadge label={home.storeHighlight.badge} />
            <h2>{home.storeHighlight.name}</h2>
            <p>{home.storeHighlight.description}</p>
          </div>
          <Link className="sm-btn" to={home.storeHighlight.ctaTo}>
            {home.storeHighlight.ctaLabel}
          </Link>
        </div>
      </RevealSection>

      {/* Helpful Links Band */}
      <RevealSection className="sm-help">
        <h2>{home.helpBands.heading}</h2>
        <div className="sm-lines">
          {home.helpBands.items.map((item) => (
            <Link key={item.title} to={item.to}>
              <b>{item.title}</b>
              <span>{item.subtitle}</span>
              <ArrowRightIcon />
            </Link>
          ))}
        </div>
      </RevealSection>
    </SupermarketLayout>
  );
}
