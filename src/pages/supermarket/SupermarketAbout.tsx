import { supermarketData } from '../../data';
import { AshrithaGroupLogo } from '../../components/BrandEmblems';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { RevealSection } from '../../components/RevealSection';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketAbout() {
  const { about, brand } = supermarketData;

  return (
    <SupermarketLayout headerVariant="ink-on-mango">
      <SeoHead
        title={about.seoTitle}
        description={about.seoDescription}
        themeColor={brand.themeColor}
      />

      {/* Mango Hero with Floating 3D Produce */}
      <section className="sm-a-hero">
        {about.hero.floatingItems.map((item, idx) => (
          <img
            key={idx}
            src={item.src}
            alt=""
            aria-hidden="true"
            className="sm-a-float"
            style={
              {
                '--w': item.width,
                '--l': item.left,
                '--t': item.top,
                '--a': item.angle,
                '--d': item.delay ?? '0s',
              } as React.CSSProperties
            }
          />
        ))}
        <h1>{about.hero.headline}</h1>
      </section>

      {/* About Overview */}
      <RevealSection className="sm-a-intro">
        <h2>{about.overview.heading}</h2>
        <div>
          {about.overview.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </RevealSection>

      {/* Brand Story (Placeholder marked) */}
      <RevealSection className="sm-story-section">
        <div>
          <PlaceholderBadge label={about.story.badge} />
          <h2>{about.story.heading}</h2>
        </div>
        <div>
          {about.story.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </RevealSection>

      {/* Mission & Vision Split */}
      <RevealSection className="sm-mv-grid">
        <article className="sm-mv-card sm-mv-card--mission">
          <PlaceholderBadge label={about.missionVision.mission.badge} />
          <h2>{about.missionVision.mission.title}</h2>
          <p>{about.missionVision.mission.statement}</p>
        </article>
        <article className="sm-mv-card sm-mv-card--vision">
          <PlaceholderBadge label={about.missionVision.vision.badge} />
          <h2>{about.missionVision.vision.title}</h2>
          <p>{about.missionVision.vision.statement}</p>
        </article>
      </RevealSection>

      {/* Rotating Group Seal */}
      <RevealSection className="sm-a-grp">
        <div className="sm-seal-wrap">
          <svg
            className="sm-seal"
            viewBox="0 0 400 400"
            role="img"
            aria-label="Part of Ashritha Group circular emblem"
          >
            <defs>
              <path
                id="smSealPath"
                d="M200 200m-150 0a150 150 0 1 1 300 0a150 150 0 1 1-300 0"
              />
            </defs>
            <circle cx="200" cy="200" r="196" fill="#FFBF38" />
            <circle cx="200" cy="200" r="122" fill="#14583F" />
            <text
              fontFamily="Nunito, sans-serif"
              fontWeight="900"
              fontSize="41"
              fill="#192E25"
              letterSpacing="0.5"
            >
              <textPath href="#smSealPath" textLength="930">
                {about.groupSection.sealText}
              </textPath>
            </text>
          </svg>
          <AshrithaGroupLogo variant="seal" decorative={false} />
        </div>
        <div className="sm-a-grp-tx">
          <h2>{about.groupSection.heading}</h2>
          <p>{about.groupSection.description}</p>
        </div>
      </RevealSection>

      {/* Full-Bleed Purpose Statement */}
      <RevealSection className="sm-a-pur">
        <img src={about.purposeBand.image} alt={about.purposeBand.alt} loading="lazy" />
        <p className="sm-big">{about.purposeBand.statement}</p>
      </RevealSection>

      {/* Corporate Summary Table */}
      <RevealSection className="sm-a-co">
        <h2>{about.corporateTable.heading}</h2>
        <table>
          <tbody>
            {about.corporateTable.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {row.value}{' '}
                  {row.isPlaceholder && (
                    <PlaceholderBadge label="Placeholder" className="sm-draft-inline" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </RevealSection>
    </SupermarketLayout>
  );
}
