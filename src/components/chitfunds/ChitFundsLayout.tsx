import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { chitFundsData } from '../../data';
import { ChitFundsLogoMark, MenuBarsIcon } from '../BrandEmblems';

interface ChitFundsLayoutProps {
  children: ReactNode;
  headerVariant?: 'navy' | 'paper' | 'dark-on-brass';
}

export function ChitFundsLayout({
  children,
  headerVariant = 'navy',
}: ChitFundsLayoutProps) {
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
    headerVariant === 'paper'
      ? ({ '--hd': '#FAF8F2' } as CSSProperties)
      : headerVariant === 'dark-on-brass'
        ? ({ '--hd': '#0d2034' } as CSSProperties)
        : ({ '--hd': '#132C46' } as CSSProperties);

  const isCurrent = (to: string) => location.pathname === to;

  return (
    <div className="cf">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="cf-top" style={headerStyle}>
        <div className="cf-top-bar">
          <Link className="cf-logo" to={chitFundsData.brand.homePath}>
            <ChitFundsLogoMark />
            <span>
              <b>{chitFundsData.brand.name}</b>
              {chitFundsData.brand.subline}
            </span>
          </Link>

          <nav aria-label="Chit Funds primary navigation">
            {chitFundsData.navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isCurrent(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="cf-menu-wrap">
            <button
              type="button"
              className="cf-menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="cf-mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MenuBarsIcon />
            </button>

            {menuOpen && (
              <nav
                id="cf-mobile-drawer"
                className="cf-drawer"
                aria-label="Chit Funds mobile menu"
              >
                {chitFundsData.navigation.map((item) => (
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
                  to={chitFundsData.disclosuresLink.to}
                  aria-current={isCurrent(chitFundsData.disclosuresLink.to) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {chitFundsData.disclosuresLink.label}
                </Link>
              </nav>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="cf-foot">
        <div className="cf-dots" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="cf-foot-cols">
          <p className="cf-pf">{chitFundsData.footer.statement}</p>
          {chitFundsData.footer.columns.map((col, idx) => (
            <ul key={idx}>
              {col.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="cf-foot-fine">
          {chitFundsData.footer.finePrint.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      </footer>
    </div>
  );
}
