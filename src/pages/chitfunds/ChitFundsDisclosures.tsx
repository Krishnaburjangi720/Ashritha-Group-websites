import { chitFundsData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';

export function ChitFundsDisclosures() {
  const { disclosures, brand } = chitFundsData;

  return (
    <ChitFundsLayout headerVariant="navy">
      <SeoHead
        title={disclosures.seoTitle}
        description={disclosures.seoDescription}
        themeColor={brand.themeColor}
      />

      <section className="cf-l-hero">
        <h1>{disclosures.headline}</h1>
        <p>
          <PlaceholderBadge label={disclosures.badge} variant="cf" />
        </p>
      </section>

      <section className="cf-l-body">
        <nav aria-label="On this page">
          {disclosures.sections.map((sec) => (
            <a key={sec.id} href={`#${sec.id}`}>
              {sec.title}
            </a>
          ))}
        </nav>

        <div>
          {disclosures.sections.map((sec) => (
            <section key={sec.id} id={sec.id}>
              <h2>{sec.title}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </ChitFundsLayout>
  );
}
