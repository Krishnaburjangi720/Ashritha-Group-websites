import { chitFundsData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { ChitFundsLayout } from '../../components/chitfunds/ChitFundsLayout';

export function ChitFundsAbout() {
  const { about, brand } = chitFundsData;

  return (
    <ChitFundsLayout headerVariant="navy">
      <SeoHead
        title={about.seoTitle}
        description={about.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Editorial Ledger Hero */}
      <section className="cf-b-hero">
        <h1>{about.hero.headline}</h1>
        <div className="cf-b-pic">
          <img src={about.hero.image} alt={about.hero.alt} fetchPriority="high" />
          <p>{about.hero.caption}</p>
        </div>
      </section>

      {/* Company Overview */}
      <RevealSection className="cf-b-in">
        <div>
          <p className="cf-pf">{about.overview.statement}</p>
          <div className="cf-b-c2">
            {about.overview.columns.map((col, idx) => (
              <p key={idx}>{col}</p>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Brand Story (Placeholder marked) */}
      <RevealSection className="cf-story">
        <div>
          <PlaceholderBadge label={about.story.badge} variant="cf" />
          <h2>{about.story.heading}</h2>
        </div>
        <div>
          {about.story.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </RevealSection>

      {/* Mission & Vision Split */}
      <RevealSection className="cf-mv">
        <article className="cf-mv-card cf-mv-card--mission">
          <PlaceholderBadge label={about.missionVision.mission.badge} variant="cf" />
          <h2>{about.missionVision.mission.title}</h2>
          <p>{about.missionVision.mission.statement}</p>
        </article>
        <article className="cf-mv-card cf-mv-card--vision">
          <PlaceholderBadge label={about.missionVision.vision.badge} variant="cf" />
          <h2>{about.missionVision.vision.title}</h2>
          <p>{about.missionVision.vision.statement}</p>
        </article>
      </RevealSection>

      {/* Corporate & Regulatory Summary */}
      <RevealSection className="cf-b-co">
        <div>
          <h2>{about.corporateTable.heading}</h2>
          <p>{about.corporateTable.description}</p>
        </div>
        <table>
          <tbody>
            {about.corporateTable.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {row.value}{' '}
                  {row.isPlaceholder && (
                    <PlaceholderBadge label="Pending verification" variant="cf" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </RevealSection>
    </ChitFundsLayout>
  );
}
