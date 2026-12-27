import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { groupData } from '../data';
import type { BusinessId } from '../types/showcase';

interface ShowcaseContextValue {
  activeBusiness: BusinessId;
  previousBusiness: BusinessId | null;
  revealKey: number;
  isRevealing: boolean;
  announcement: string;
  switchBusiness: (target: BusinessId) => void;
}

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

export function getBusinessFromPath(pathname: string): BusinessId {
  return pathname.startsWith('/chit-funds') ? 'chit-funds' : 'supermarket';
}

export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const activeBusiness = getBusinessFromPath(location.pathname);
  const [previousBusiness, setPreviousBusiness] = useState<BusinessId | null>(null);
  const [revealKey, setRevealKey] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (!isRevealing) return;
    const timer = window.setTimeout(() => {
      setIsRevealing(false);
      setPreviousBusiness(null);
    }, groupData.dock.transitionMs);
    return () => window.clearTimeout(timer);
  }, [isRevealing, revealKey]);

  const switchBusiness = useCallback(
    (target: BusinessId) => {
      const targetConfig = groupData.dock.businesses.find((b) => b.id === target);
      if (!targetConfig) return;

      if (target === activeBusiness) {
        if (location.pathname !== targetConfig.homePath) {
          navigate(targetConfig.homePath);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setPreviousBusiness(activeBusiness);
      setRevealKey((prev) => prev + 1);
      setIsRevealing(true);
      setAnnouncement(
        `Switched to ${targetConfig.brandPrefix} ${targetConfig.name}`,
      );

      navigate(targetConfig.homePath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeBusiness, location.pathname, navigate],
  );

  const value = useMemo(
    () => ({
      activeBusiness,
      previousBusiness,
      revealKey,
      isRevealing,
      announcement,
      switchBusiness,
    }),
    [
      activeBusiness,
      previousBusiness,
      revealKey,
      isRevealing,
      announcement,
      switchBusiness,
    ],
  );

  return (
    <ShowcaseContext.Provider value={value}>
      {children}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </ShowcaseContext.Provider>
  );
}

export function useShowcase() {
  const ctx = useContext(ShowcaseContext);
  if (!ctx) {
    throw new Error('useShowcase must be used inside ShowcaseProvider');
  }
  return ctx;
}
