import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supermarketData } from '../../data';
import { MenuBarsIcon, SupermarketLogoMark } from '../BrandEmblems';

interface SupermarketLayoutProps {
  children: ReactNode;
  headerVariant?: 'default' | 'light' | 'ink-on-mango' | 'cream-on-tomato';
}

export function SupermarketLayout({
  children,
  headerVariant = 'default',
}: SupermarketLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const headerStyle: CSSProperties =
    headerVariant === 'light'
      ? ({ '--hd': '#FFFAEF', '--hb': '#14583F' } as CSSProperties)
      : headerVariant === 'ink-on-mango'
        ? ({ '--hd': '#192E25', '--hb': '#FFBF38' } as CSSProperties)
        : headerVariant === 'cream-on-tomato'
          ? ({ '--hd': '#B63824', '--hb': '#FFFAEF' } as CSSProperties)
          : {};

  const isCurrent = (to: string) => {
    if (to === '/supermarket') {
      return location.pathname === '/' || location.pathname === '/supermarket';
    }
    return location.pathname === to;
  };

  return (
    <div className="sm">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sm-top" style={headerStyle}>
        <Link className="sm-logo" to={supermarketData.brand.homePath}>
          <SupermarketLogoMark />
          <span>
            <b>{supermarketData.brand.name}</b>
            {supermarketData.brand.subline}
          </span>
        </Link>

        <nav aria-label="Supermarket primary navigation">
          {supermarketData.navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isCurrent(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="sm-short" to={supermarketData.mobileShortAction.to}>
          {supermarketData.mobileShortAction.label}
        </Link>

        <div className="sm-menu-wrap">
          <button
            type="button"
            className="sm-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="sm-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuBarsIcon />
          </button>

          {menuOpen && (
            <nav
              id="sm-mobile-drawer"
              className="sm-drawer"
              aria-label="Supermarket mobile menu"
            >
              {supermarketData.navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isCurrent(item.to) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to={supermarketData.privacyLink.to}
                aria-current={isCurrent(supermarketData.privacyLink.to) ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {supermarketData.privacyLink.label}
              </Link>
            </nav>
          )}
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="sm-foot">
        <div className="sm-foot-cols">
          <p className="sm-big">{supermarketData.footer.headline}</p>
          {supermarketData.footer.columns.map((col, idx) => (
            <ul key={idx}>
              {col.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="sm-foot-grp">
          <span>{supermarketData.footer.groupNote}</span>
          <span>{supermarketData.footer.placeholderNote}</span>
        </div>
        <div className="sm-foot-wm" aria-hidden="true">
          {supermarketData.footer.watermark}
        </div>
      </footer>
    </div>
  );
}
