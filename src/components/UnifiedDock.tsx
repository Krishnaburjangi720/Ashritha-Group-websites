import { groupData } from '../data';
import { useShowcase } from '../context/ShowcaseContext';
import { BasketDockIcon, CoinsDockIcon } from './BrandEmblems';
import type { BusinessId } from '../types/showcase';

export function UnifiedDock() {
  const { activeBusiness, switchBusiness } = useShowcase();

  const renderIcon = (id: BusinessId) =>
    id === 'supermarket' ? <BasketDockIcon /> : <CoinsDockIcon />;

  return (
    <div className="dock-shell">
      <nav
        className={`dock-nav ${
          activeBusiness === 'supermarket' ? 'dock-nav--sm' : 'dock-nav--cf'
        }`}
        aria-label={groupData.dock.ariaLabel}
      >
        {groupData.dock.businesses.map((biz) => {
          const isCurrent = activeBusiness === biz.id;
          return (
            <button
              key={biz.id}
              type="button"
              className="dock-item"
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={biz.ariaLabel}
              onClick={() => switchBusiness(biz.id)}
            >
              {renderIcon(biz.id)}
              <span className="dock-item-text">
                <span className="dock-item-prefix">{biz.brandPrefix}</span>
                <b className="dock-item-name">{biz.name}</b>
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
