import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { chitFundsData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';

export function ChitFundsOffice() {
  const { officeValues, brand } = chitFundsData;

  return (
    <ChitFundsLayout headerVariant="navy">
      <SeoHead
        title={officeValues.seoTitle}
        description={officeValues.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Editorial Hero */}
      <section className="cf-o-hero">
        <h1>{officeValues.hero.headline}</h1>
        <p style={{ fontSize: 19.5 }}>{officeValues.hero.subtitle}</p>
      </section>

      {/* Three Core Values */}
      <RevealSection className="cf-b-pur">
        <h2>{officeValues.values.heading}</h2>
        {officeValues.values.items.map((val) => (
          <div key={val.title}>
            <h3>{val.title}</h3>
            <p>{val.body}</p>
          </div>
        ))}
      </RevealSection>

      {/* Customer Commitment */}
      <RevealSection className="cf-commit">
        <div className="cf-commit-head">
          <h2>{officeValues.customerCommitment.heading}</h2>
          <p>{officeValues.customerCommitment.subtitle}</p>
        </div>
        <div className="cf-commit-grid">
          {officeValues.customerCommitment.pillars.map((pillar) => (
            <article key={pillar.title} className="cf-commit-card">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Office & Infrastructure Showcase */}
      <RevealSection className="cf-office">
        <div className="cf-office-head">
          <div>
            <h2>{officeValues.officeShowcase.heading}</h2>
            <p>{officeValues.officeShowcase.subtitle}</p>
          </div>
          <PlaceholderBadge label={officeValues.officeShowcase.badge} variant="cf" />
        </div>

        <div className="cf-office-gallery">
          {officeValues.officeShowcase.gallery.map((item) => (
            <div key={item.title} className="cf-office-photo">
              <figure>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <figcaption>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>

        <div className="cf-fac-grid">
          {officeValues.officeShowcase.facilities.map((fac) => (
            <article key={fac.title} className="cf-fac-card">
              <span className="cf-fac-std">{fac.standard}</span>
              <h3>{fac.title}</h3>
              <p>{fac.detail}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Support Lanes & Grievance Redressal Ladder */}
      <RevealSection
        className="cf-lane"
        style={{ '--bg': '#efe8d7', '--fg': '#202C38' } as CSSProperties}
      >
        <h2>{officeValues.supportLanes.general.title}</h2>
        <div className="cf-lane-in">
          <p>{officeValues.supportLanes.general.body}</p>
          <div className="cf-cta">
            {officeValues.supportLanes.general.links.map((lk, idx) => (
              <Link
                key={lk.to}
                to={lk.to}
                className={idx === 0 ? 'cf-btn' : 'cf-btn cf-btn--ghost'}
              >
                {lk.label}
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection
        className="cf-lane"
        style={{ '--bg': '#00695F', '--fg': '#FAF8F2' } as CSSProperties}
      >
        <h2>{officeValues.supportLanes.existingMember.title}</h2>
        <div className="cf-lane-in">
          <p>{officeValues.supportLanes.existingMember.body}</p>
          <ul>
            {officeValues.supportLanes.existingMember.checklistItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </RevealSection>

      <RevealSection
        className="cf-lane"
        style={{ '--bg': '#132C46', '--fg': '#FAF8F2' } as CSSProperties}
      >
        <h2>{officeValues.supportLanes.grievance.title}</h2>
        <div className="cf-lane-in">
          <p>{officeValues.supportLanes.grievance.body}</p>
          <ol className="cf-lad">
            {officeValues.supportLanes.grievance.steps.map((step) => (
              <li key={step.title}>
                <div>
                  <b>{step.title}</b>
                  {step.detail}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </RevealSection>

      {/* Grouped FAQs (Zero Search or Filtering) */}
      <RevealSection id="faqs" className="cf-faqs-full">
        <h2>{officeValues.faqs.heading}</h2>
        {officeValues.faqs.groups.map((grp) => (
          <div key={grp.groupTitle} className="cf-faq-group">
            <h3>{grp.groupTitle}</h3>
            <div className="cf-ac">
              {grp.items.map((item, idx) => (
                <details key={item.question} open={idx === 0}>
                  <summary>{item.question}</summary>
                  <div>{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </RevealSection>
    </ChitFundsLayout>
  );
}
