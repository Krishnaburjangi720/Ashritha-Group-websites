import { supermarketData } from '../../data';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { SeoHead } from '../../components/SeoHead';
import { SupermarketLayout } from '../../components/supermarket/SupermarketLayout';

export function SupermarketPrivacy() {
  const { privacy, brand } = supermarketData;

  return (
    <SupermarketLayout>
      <SeoHead
        title={privacy.seoTitle}
        description={privacy.seoDescription}
        themeColor={brand.themeColor}
      />

      <section className="sm-p-hero">
        <h1>{privacy.headline}</h1>
        <p>
          <PlaceholderBadge label={privacy.badge} />
        </p>
      </section>

      <section className="sm-p-body">
        <nav aria-label="On this page">
          {privacy.sections.map((sec) => (
            <a key={sec.id} href={`#${sec.id}`}>
              {sec.title}
            </a>
          ))}
        </nav>

        <div>
          {privacy.sections.map((sec) => (
            <section key={sec.id} id={sec.id}>
              <h2>{sec.title}</h2>
              <p>{sec.body}</p>
            </section>
          ))}
        </div>
      </section>
    </SupermarketLayout>
  );
}
