import { Link } from 'react-router-dom';
import { chitFundsData } from '../../data';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';
import { CycleStageSvg } from '../../components/chitfunds/CfCycleDiagrams';

export function ChitFundsHome() {
  const { home, brand } = chitFundsData;

  return (
    <ChitFundsLayout headerVariant="paper">
      <SeoHead
        title={home.seoTitle}
        description={home.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Brass & Navy Hero */}
      <section className="cf-hero">
        <img src={home.hero.image} alt={home.hero.alt} fetchPriority="high" />
        <div className="cf-hero-tx">
          <h1>
            {home.hero.headlineLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p>{home.hero.subheadline}</p>
          <div className="cf-cta">
            <Link className="cf-btn cf-btn--brass" to={home.hero.primaryCta.to}>
              {home.hero.primaryCta.label}
            </Link>
            <Link className="cf-btn cf-btn--ghost" to={home.hero.secondaryCta.to}>
              {home.hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Informational Notice Ribbon */}
      <div className="cf-note">
        <span>{home.noticeRibbon.text}</span>
        <Link className="cf-lk" to={home.noticeRibbon.linkTo}>
          {home.noticeRibbon.linkLabel}
        </Link>
      </div>

      {/* Editorial Stewardship Introduction */}
      <RevealSection className="cf-intro">
        <p className="cf-pf">{home.intro.statement}</p>
        <div>
          <p>{home.intro.body}</p>
          <p>
            <Link className="cf-lk" to={home.intro.linkTo}>
              {home.intro.linkLabel}
            </Link>
          </p>
        </div>
      </RevealSection>

      {/* 4-Stage Cycle Overview */}
      <RevealSection className="cf-four">
        <h2>{home.cycleOverview.heading}</h2>
        <ol>
          {home.cycleOverview.stages.map((stage, idx) => (
            <li key={stage.id}>
              <CycleStageSvg stageIndex={idx} />
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      {/* Services & Stewardship Links */}
      <RevealSection className="cf-edu">
        <h2>{home.servicesPreview.heading}</h2>
        <ul>
          {home.servicesPreview.items.map((item) => (
            <li key={item.title}>
              <Link to={item.to}>
                <b>{item.title}</b>
                <span>{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </RevealSection>

      {/* Frequently Asked Preview */}
      <RevealSection className="cf-faq">
        <div>
          <h2>{home.faqPreview.heading}</h2>
          <Link className="cf-btn" to={home.faqPreview.ctaTo}>
            {home.faqPreview.ctaLabel}
          </Link>
        </div>
        <div className="cf-ac">
          {home.faqPreview.items.map((faq, idx) => (
            <details key={faq.question} open={idx === 0}>
              <summary>{faq.question}</summary>
              <div>{faq.answer}</div>
            </details>
          ))}
        </div>
      </RevealSection>

      {/* Dusk Branch Visit Teaser */}
      <RevealSection className="cf-br-teaser">
        <img
          src={home.branchPreview.image}
          alt={home.branchPreview.alt}
          loading="lazy"
        />
        <div className="cf-br-teaser-tx">
          <h2>{home.branchPreview.heading}</h2>
          <div>
            <p>{home.branchPreview.body}</p>
            <Link className="cf-btn cf-btn--brass" to={home.branchPreview.ctaTo}>
              {home.branchPreview.ctaLabel}
            </Link>
          </div>
        </div>
      </RevealSection>
    </ChitFundsLayout>
  );
}
