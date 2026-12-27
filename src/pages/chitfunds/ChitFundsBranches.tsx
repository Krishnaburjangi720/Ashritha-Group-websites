import { Link } from 'react-router-dom';
import { chitFundsData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';

export function ChitFundsBranches() {
  const { branches, brand } = chitFundsData;

  return (
    <ChitFundsLayout headerVariant="dark-on-brass">
      <SeoHead
        title={branches.seoTitle}
        description={branches.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Brass Branch Hero */}
      <section className="cf-r-hero">
        <PlaceholderBadge label={branches.hero.badge} variant="cf" />
        <h1>{branches.hero.headline}</h1>
        <p>{branches.hero.subtitle}</p>
      </section>

      <div className="cf-r-notice">{branches.directoryNotice}</div>

      {/* Branch Locations Showcase (Zero search or filtering controls) */}
      <section className="cf-r-list" aria-label="Branch locations">
        {branches.locations.map((branch) => (
          <article key={branch.id} className="cf-br">
            <div>
              <PlaceholderBadge label={branch.badge} variant="cf" />
              <h2>{branch.name}</h2>
              <dl>
                <div>
                  <dt>Zone</dt>
                  <dd>{branch.area}</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>{branch.address}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{branch.hours}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{branch.phone}</dd>
                </div>
                <div>
                  <dt>Facilities</dt>
                  <dd>{branch.facilities}</dd>
                </div>
              </dl>
            </div>
            <img src={branch.image} alt={branch.alt} loading="lazy" />
          </article>
        ))}
      </section>

      {/* Contact Channels (Zero contact submission forms) */}
      <RevealSection className="cf-contact-grid-sec">
        <h2>{branches.contactChannels.heading}</h2>
        <p>{branches.contactChannels.subtitle}</p>
        <div className="cf-contact-cards">
          {branches.contactChannels.items.map((item) => (
            <article key={item.label} className="cf-contact-card">
              <PlaceholderBadge label={item.badge} variant="cf" />
              <h3>{item.label}</h3>
              <p className="cf-contact-val">{item.value}</p>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Pre-Visit Callout */}
      <RevealSection className="cf-bring">
        <h2>{branches.visitNote.heading}</h2>
        <div>
          <p>{branches.visitNote.body}</p>
          <Link className="cf-btn" to={branches.visitNote.ctaTo}>
            {branches.visitNote.ctaLabel}
          </Link>
        </div>
      </RevealSection>
    </ChitFundsLayout>
  );
}
