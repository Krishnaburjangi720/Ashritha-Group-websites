import { Link } from 'react-router-dom';
import { supermarketData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketExperience() {
  const { experience, brand } = supermarketData;
  const zones = experience.zonesSection.zones;

  return (
    <SupermarketLayout headerVariant="light">
      <SeoHead
        title={experience.seoTitle}
        description={experience.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Full-Bleed Aisle Hero */}
      <section className="sm-e-hero">
        <img
          src={experience.hero.image}
          alt={experience.hero.alt}
          fetchPriority="high"
        />
        <h1>{experience.hero.headline}</h1>
      </section>

      {/* Interiors & Spatial Crops Showcase */}
      <RevealSection className="sm-e-atm">
        <p>{experience.interiorsShowcase.lead}</p>
        {experience.interiorsShowcase.features.map((feat) => (
          <figure
            key={feat.title}
            style={
              {
                '--r': feat.radius,
                '--p': feat.position,
                '--s': feat.scale,
              } as React.CSSProperties
            }
          >
            <div>
              <img src={feat.image} alt={feat.alt} loading="lazy" />
            </div>
            <figcaption>
              <b>{feat.title}</b>
              {feat.caption}
            </figcaption>
          </figure>
        ))}
      </RevealSection>

      {/* Store Infrastructure Cards */}
      <RevealSection className="sm-infra">
        <h2>{experience.interiorsShowcase.infrastructureHeading}</h2>
        <div className="sm-infra-grid">
          {experience.interiorsShowcase.infrastructureCards.map((card) => (
            <article key={card.title} className="sm-infra-card">
              <span className="sm-infra-tag">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Six Curated Store Zones (Sensory Experience — Zero Product Catalogues) */}
      <RevealSection className="sm-zones-intro">
        <h2>{experience.zonesSection.heading}</h2>
        <p>{experience.zonesSection.subtitle}</p>
      </RevealSection>

      {zones.map((zone, index) => {
        if (index === 0) {
          return (
            <section key={zone.id} id={zone.id} className="sm-dp sm-dp1">
              <img src={zone.image} alt={zone.alt} loading="lazy" />
              <div className="sm-dp1-tx">
                <h3>{zone.shortTitle}</h3>
                <p className="sm-dp-lead">{zone.summary}</p>
                <p className="sm-dp-atmo">{zone.atmosphere}</p>
              </div>
            </section>
          );
        }
        if (index === 1) {
          return (
            <section key={zone.id} id={zone.id} className="sm-dp sm-dp2">
              <div className="sm-dp2-pic">
                <img src={zone.image} alt={zone.alt} loading="lazy" />
                {zone.callouts?.map((c) => (
                  <b
                    key={c.label}
                    style={{ '--x': c.x, '--y': c.y } as React.CSSProperties}
                  >
                    {c.label}
                  </b>
                ))}
              </div>
              <div className="sm-dp2-tx">
                <h3>{zone.shortTitle}</h3>
                <div>
                  <p className="sm-dp-lead">{zone.summary}</p>
                  <p className="sm-dp-atmo" style={{ marginTop: 10 }}>
                    {zone.atmosphere}
                  </p>
                </div>
              </div>
            </section>
          );
        }
        if (index === 2) {
          return (
            <section key={zone.id} id={zone.id} className="sm-dp sm-dp3">
              <img src={zone.image} alt={zone.alt} loading="lazy" />
              <div className="sm-dp3-tx">
                <h3>{zone.shortTitle}</h3>
                <p className="sm-dp-lead">{zone.summary}</p>
                <p className="sm-dp-atmo">{zone.atmosphere}</p>
              </div>
            </section>
          );
        }
        if (index === 3) {
          return (
            <section key={zone.id} id={zone.id} className="sm-dp sm-dp4">
              <div className="sm-tin">
                <img src={zone.image} alt={zone.alt} loading="lazy" />
              </div>
              <div>
                <h3>{zone.shortTitle}</h3>
                <p className="sm-dp-lead" style={{ marginTop: 22 }}>
                  {zone.summary}
                </p>
                <p className="sm-dp-atmo" style={{ marginTop: 14 }}>
                  {zone.atmosphere}
                </p>
              </div>
            </section>
          );
        }
        if (index === 4) {
          return (
            <section key={zone.id} id={zone.id} className="sm-dp sm-dp5">
              <img src={zone.image} alt={zone.alt} loading="lazy" />
              <div className="sm-dp5-tx">
                <h3>{zone.shortTitle}</h3>
                <p className="sm-dp-lead">{zone.summary}</p>
                <p className="sm-dp-atmo">{zone.atmosphere}</p>
              </div>
            </section>
          );
        }
        return (
          <section key={zone.id} id={zone.id} className="sm-dp sm-dp6">
            <div className="sm-dp6-tx">
              <h3>{zone.shortTitle}</h3>
              <div>
                <p className="sm-dp-lead">{zone.summary}</p>
                <p className="sm-dp-atmo" style={{ marginTop: 10 }}>
                  {zone.atmosphere}
                </p>
              </div>
            </div>
            <img src={zone.image} alt={zone.alt} loading="lazy" />
          </section>
        );
      })}

      {/* Quality Pillars */}
      <RevealSection className="sm-pil">
        <h2>{experience.qualityPillars.heading}</h2>
        <ul>
          {experience.qualityPillars.items.map((item) => (
            <li key={item.title}>
              <b>{item.title}</b>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </RevealSection>

      {/* 4-Step Freshness Standard */}
      <RevealSection className="sm-std">
        <div className="sm-std-head">
          <h2>{experience.freshnessProcess.heading}</h2>
          <PlaceholderBadge label={experience.freshnessProcess.badge} />
        </div>
        <ol>
          {experience.freshnessProcess.steps.map((step) => (
            <li key={step.step}>
              <img src={step.image} alt="" aria-hidden="true" loading="lazy" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      {/* Customer Commitment */}
      <RevealSection className="sm-commit">
        <h2>{experience.customerCommitment.heading}</h2>
        <div className="sm-commit-grid">
          {experience.customerCommitment.points.map((pt) => (
            <article key={pt.title} className="sm-commit-card">
              <h3>{pt.title}</h3>
              <p>{pt.body}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Everyday Kitchen Bowls */}
      <RevealSection className="sm-dish">
        <h2>{experience.kitchenInspiration.heading}</h2>
        <div className="sm-dish-g">
          {experience.kitchenInspiration.dishes.map((dish) => (
            <article key={dish.name}>
              <div
                className="sm-dish-bowl"
                role="img"
                aria-label={dish.alt}
                style={{
                  backgroundImage: `url(${experience.kitchenInspiration.spriteImage})`,
                  backgroundPosition: dish.bgPosition,
                }}
              />
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 64, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="sm-btn" to="/supermarket/gallery">
            Explore photo gallery
          </Link>
          <Link className="sm-btn sm-btn--line" to="/supermarket/stores">
            Find a store
          </Link>
        </div>
      </RevealSection>
    </SupermarketLayout>
  );
}
