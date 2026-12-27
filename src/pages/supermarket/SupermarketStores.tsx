import { supermarketData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketStores() {
  const { stores, brand } = supermarketData;

  return (
    <SupermarketLayout headerVariant="light">
      <SeoHead
        title={stores.seoTitle}
        description={stores.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Store Locations Hero */}
      <section className="sm-st-hero">
        <PlaceholderBadge label={stores.hero.badge} />
        <h1>{stores.hero.headline}</h1>
        <p>{stores.hero.subtitle}</p>
      </section>

      {/* Store Locations Showcase (Zero search/filter controls) */}
      {stores.locations.map((store, idx) => (
        <article
          key={store.id}
          className={`sm-store ${idx % 2 === 1 ? 'sm-store--right' : ''}`}
        >
          <img src={store.image} alt={store.alt} loading="lazy" />
          <div className="sm-store-card">
            <PlaceholderBadge label={store.badge} />
            <h2>{store.name}</h2>
            <dl>
              <dt>Zone</dt>
              <dd>{store.area}</dd>
              <dt>Address</dt>
              <dd>{store.address}</dd>
              <dt>Hours</dt>
              <dd>{store.hours}</dd>
              <dt>Phone</dt>
              <dd>{store.phone}</dd>
              <dt>Facilities</dt>
              <dd>{store.facilities}</dd>
            </dl>
          </div>
        </article>
      ))}

      <RevealSection className="sm-st-note">
        <h3>{stores.directoryNote.heading}</h3>
        <p>{stores.directoryNote.body}</p>
      </RevealSection>

      {/* Customer Assistance & Contact Information (Zero forms) */}
      <RevealSection id="contact" className="sm-c-hero">
        <div className="sm-c-pic">
          <img
            src={stores.contactSection.bellImage}
            alt={stores.contactSection.bellAlt}
            loading="lazy"
          />
        </div>
        <div className="sm-c-tx">
          <h2>{stores.contactSection.heading}</h2>
          <div className="sm-acc">
            {stores.contactSection.guidanceItems.map((item, idx) => (
              <details key={item.question} open={idx === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="sm-c-visit">
        <h2>{stores.contactSection.beforeVisitHeading}</h2>
        {stores.contactSection.beforeVisitSteps.map((step) => (
          <div key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </RevealSection>

      <RevealSection className="sm-c-ph">
        {stores.contactSection.channels.map((ch) => (
          <div
            key={ch.label}
            className={`sm-c-ph-card sm-c-ph-card--${ch.variant}`}
          >
            <h3>{ch.label}</h3>
            <p>{ch.description}</p>
            <p className="sm-c-ph-val">{ch.value}</p>
            <PlaceholderBadge label={ch.badge} />
          </div>
        ))}
      </RevealSection>
    </SupermarketLayout>
  );
}
