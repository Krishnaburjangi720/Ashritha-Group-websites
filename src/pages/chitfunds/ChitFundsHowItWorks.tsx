import { useState } from 'react';
import { Link } from 'react-router-dom';
import { chitFundsData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';
import {
  SubscriberDiagramSvg,
  TicketDiagramSvg,
} from '../../components/chitfunds/CfCycleDiagrams';

export function ChitFundsHowItWorks() {
  const { howItWorks, brand } = chitFundsData;
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const ring = howItWorks.interactiveRing;
  const currentStep = ring.steps[activeStepIdx] ?? ring.steps[0];

  const seatCoordinates = Array.from({ length: ring.memberCount }, (_, i) => {
    const angle = (i * Math.PI) / (ring.memberCount / 2) - Math.PI / 2;
    return {
      seatNumber: i + 1,
      left: `${(50 + 43 * Math.cos(angle)).toFixed(2)}%`,
      top: `${(50 + 43 * Math.sin(angle)).toFixed(2)}%`,
    };
  });

  const getSeatClass = (seatNumber: number) => {
    if (currentStep.mode === 'all-in') return 'cf-ring-seat cf-ring-seat--in';
    if (currentStep.mode === 'winner') {
      return seatNumber === ring.selectedTicket
        ? 'cf-ring-seat cf-ring-seat--win'
        : 'cf-ring-seat cf-ring-seat--dim';
    }
    return 'cf-ring-seat cf-ring-seat--dim';
  };

  return (
    <ChitFundsLayout headerVariant="paper">
      <SeoHead
        title={howItWorks.seoTitle}
        description={howItWorks.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Navy Hero */}
      <section className="cf-w-hero">
        <h1>{howItWorks.hero.headline}</h1>
        <p>{howItWorks.hero.subtitle}</p>
      </section>

      {/* Services Overview */}
      <RevealSection id="services" className="cf-services">
        <div className="cf-services-head">
          <h2>{howItWorks.servicesOverview.heading}</h2>
          <p>{howItWorks.servicesOverview.intro}</p>
        </div>
        <div className="cf-services-grid">
          {howItWorks.servicesOverview.services.map((svc) => (
            <article key={svc.number} className="cf-service-card">
              <span className="cf-service-num">{svc.number}</span>
              <h3>{svc.title}</h3>
              <p className="cf-service-sum">{svc.summary}</p>
              <p>{svc.detail}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Interactive 20-Seat Conceptual Walkthrough */}
      <section className="cf-stage-intro">
        <h2>{ring.heading}</h2>
        <p>{ring.subtitle}</p>
      </section>

      <section className="cf-stage" aria-label="Interactive conceptual chit cycle">
        <div className="cf-ring">
          {seatCoordinates.map((seat) => (
            <i
              key={seat.seatNumber}
              className={getSeatClass(seat.seatNumber)}
              style={{ left: seat.left, top: seat.top }}
            >
              {seat.seatNumber}
            </i>
          ))}
          <div className="cf-ring-mid" aria-live="polite">
            <span>{currentStep.centerTop}</span>
            <b>{currentStep.centerMid}</b>
            <span>{currentStep.centerLow}</span>
          </div>
        </div>

        <div className="cf-steps">
          <div style={{ marginBottom: 22 }}>
            <PlaceholderBadge label={ring.badge} variant="cf" />
          </div>
          {ring.steps.map((step, idx) => {
            const isOpen = idx === activeStepIdx;
            return (
              <button
                key={step.stepNumber}
                type="button"
                aria-pressed={isOpen}
                onClick={() => setActiveStepIdx(idx)}
              >
                <span className="cf-step-n">{step.stepNumber}</span>
                <b>{step.title}</b>
                {isOpen && <p>{step.description}</p>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Core Concept Definitions */}
      <RevealSection className="cf-words">
        <div>
          <h2>{howItWorks.coreDefinitions.subscriber.title}</h2>
          <p>{howItWorks.coreDefinitions.subscriber.body}</p>
          <SubscriberDiagramSvg />
        </div>
        <div>
          <h2>{howItWorks.coreDefinitions.ticket.title}</h2>
          <p>{howItWorks.coreDefinitions.ticket.body}</p>
          <TicketDiagramSvg />
        </div>
      </RevealSection>

      {/* Conceptual Payout Structure (Strictly Non-Calculator) */}
      <RevealSection className="cf-struct">
        <div className="cf-struct-head">
          <h2>{howItWorks.conceptualStructure.heading}</h2>
          <PlaceholderBadge label={howItWorks.conceptualStructure.badge} variant="cf" />
        </div>
        <div className="cf-struct-row">
          <div className="cf-struct-box">
            <h3>{howItWorks.conceptualStructure.blocks[0].label}</h3>
            <p>{howItWorks.conceptualStructure.blocks[0].description}</p>
          </div>
          <span className="cf-struct-op" aria-label="minus">
            −
          </span>
          <div className="cf-struct-box">
            <h3>{howItWorks.conceptualStructure.blocks[1].label}</h3>
            <p>{howItWorks.conceptualStructure.blocks[1].description}</p>
          </div>
          <span className="cf-struct-op" aria-label="equals">
            =
          </span>
          <div className="cf-struct-box">
            <h3>{howItWorks.conceptualStructure.blocks[2].label}</h3>
            <p>{howItWorks.conceptualStructure.blocks[2].description}</p>
          </div>
        </div>
        <p style={{ marginTop: 26, maxWidth: '48em' }}>
          {howItWorks.conceptualStructure.footnote}
        </p>
      </RevealSection>

      {/* Full Tenure Continuation Visual */}
      <RevealSection className="cf-keep">
        <h2>{howItWorks.tenureContinuation.heading}</h2>
        <p>{howItWorks.tenureContinuation.body}</p>
        <div
          className="cf-mon"
          role="img"
          aria-label="Twenty monthly contribution columns showing selection in month 6 and continued contributions through month 20"
        >
          {Array.from(
            { length: howItWorks.tenureContinuation.totalMonths },
            (_, idx) => {
              const month = idx + 1;
              return (
                <i
                  key={month}
                  className={
                    month === howItWorks.tenureContinuation.selectedMonth ? 'w' : undefined
                  }
                >
                  {month}
                </i>
              );
            },
          )}
        </div>
        <div className="cf-keep-lg">
          {howItWorks.tenureContinuation.legend.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </RevealSection>

      {/* Plain-Words Glossary */}
      <RevealSection className="cf-glo">
        <h2>{howItWorks.glossary.heading}</h2>
        <dl>
          {howItWorks.glossary.terms.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.definition}</dd>
            </div>
          ))}
        </dl>
      </RevealSection>

      {/* Next Navigation Callout */}
      <RevealSection className="cf-nxt">
        <p className="cf-pf">{howItWorks.nextStep.statement}</p>
        <Link className="cf-btn" to={howItWorks.nextStep.ctaTo}>
          {howItWorks.nextStep.ctaLabel}
        </Link>
      </RevealSection>
    </ChitFundsLayout>
  );
}
