export type BusinessId = 'supermarket' | 'chit-funds';

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

export interface DockBusinessConfig {
  id: BusinessId;
  brandPrefix: string;
  name: string;
  tagline: string;
  homePath: string;
  ariaLabel: string;
}

export interface GroupConfig {
  groupName: string;
  logo: string;
  logoAlt: string;
  siteTitleSuffix: string;
  defaultDescription: string;
  placeholderNotice: string;
  dock: {
    ariaLabel: string;
    transitionMs: number;
    businesses: DockBusinessConfig[];
  };
}

export interface InlineStatementPart {
  type: 'text' | 'pill';
  text?: string;
  image?: string;
  alt?: string;
  bgPosition?: string;
  bgSize?: string;
}

export interface StoreZoneItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  atmosphere: string;
  image: string;
  alt: string;
  stripOffset?: string;
  callouts?: Array<{ label: string; x: string; y: string }>;
  highlightStyle?: 'arch' | 'bands' | 'minimal' | 'bowl' | 'capsule' | 'ambient';
}

export interface SupermarketData {
  brand: {
    name: string;
    subline: string;
    homePath: string;
    themeColor: string;
  };
  navigation: NavLinkItem[];
  mobileShortAction: NavLinkItem;
  privacyLink: NavLinkItem;
  home: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      subheadline: string;
      image: string;
      alt: string;
      primaryCta: NavLinkItem;
      secondaryCta: NavLinkItem;
    };
    intro: {
      badgeLines: string[];
      parts: InlineStatementPart[];
    };
    zonesPreview: {
      heading: string;
      ctaLabel: string;
      ctaTo: string;
    };
    interiorsPreview: {
      image: string;
      alt: string;
      heading: string;
      highlights: Array<{ title: string; body: string }>;
    };
    storyPreview: {
      badge: string;
      heading: string;
      body: string;
      ctaLabel: string;
      ctaTo: string;
    };
    galleryPreview: {
      heading: string;
      body: string;
      ctaLabel: string;
      ctaTo: string;
      images: Array<{ src: string; alt: string; label: string }>;
    };
    storeHighlight: {
      badge: string;
      name: string;
      description: string;
      image: string;
      alt: string;
      ctaLabel: string;
      ctaTo: string;
    };
    helpBands: {
      heading: string;
      items: Array<{ title: string; subtitle: string; to: string }>;
    };
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      floatingItems: Array<{
        src: string;
        width: string;
        left: string;
        top: string;
        angle: string;
        delay?: string;
      }>;
    };
    overview: {
      heading: string;
      paragraphs: string[];
    };
    story: {
      badge: string;
      heading: string;
      paragraphs: string[];
    };
    missionVision: {
      mission: { badge: string; title: string; statement: string };
      vision: { badge: string; title: string; statement: string };
    };
    groupSection: {
      sealText: string;
      heading: string;
      description: string;
    };
    purposeBand: {
      image: string;
      alt: string;
      statement: string;
    };
    corporateTable: {
      heading: string;
      rows: Array<{ label: string; value: string; isPlaceholder: boolean }>;
    };
  };
  experience: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      image: string;
      alt: string;
    };
    interiorsShowcase: {
      lead: string;
      features: Array<{
        title: string;
        caption: string;
        image: string;
        alt: string;
        radius: string;
        position: string;
        scale: string;
      }>;
      infrastructureHeading: string;
      infrastructureCards: Array<{
        title: string;
        detail: string;
        tag: string;
      }>;
    };
    zonesSection: {
      heading: string;
      subtitle: string;
      zones: StoreZoneItem[];
    };
    qualityPillars: {
      heading: string;
      items: Array<{ title: string; description: string }>;
    };
    freshnessProcess: {
      heading: string;
      badge: string;
      steps: Array<{
        step: string;
        title: string;
        description: string;
        image: string;
      }>;
    };
    customerCommitment: {
      heading: string;
      points: Array<{ title: string; body: string }>;
    };
    kitchenInspiration: {
      heading: string;
      spriteImage: string;
      dishes: Array<{
        name: string;
        description: string;
        bgPosition: string;
        alt: string;
      }>;
    };
  };
  gallery: {
    seoTitle: string;
    seoDescription: string;
    badge: string;
    headline: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      category: string;
      caption: string;
      image: string;
      alt: string;
    }>;
  };
  stores: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      subtitle: string;
      badge: string;
    };
    locations: Array<{
      id: string;
      badge: string;
      name: string;
      area: string;
      address: string;
      hours: string;
      phone: string;
      facilities: string;
      image: string;
      alt: string;
    }>;
    directoryNote: {
      heading: string;
      body: string;
    };
    contactSection: {
      heading: string;
      bellImage: string;
      bellAlt: string;
      guidanceItems: Array<{ question: string; answer: string }>;
      beforeVisitHeading: string;
      beforeVisitSteps: Array<{ title: string; body: string }>;
      channels: Array<{
        label: string;
        description: string;
        value: string;
        badge: string;
        variant: 'mango' | 'cream' | 'tomato';
      }>;
    };
  };
  privacy: {
    seoTitle: string;
    seoDescription: string;
    headline: string;
    badge: string;
    sections: Array<{ id: string; title: string; body: string }>;
  };
  footer: {
    headline: string;
    columns: NavLinkItem[][];
    groupNote: string;
    placeholderNote: string;
    watermark: string;
  };
}

export interface ChitFundsData {
  brand: {
    name: string;
    subline: string;
    homePath: string;
    themeColor: string;
  };
  navigation: NavLinkItem[];
  disclosuresLink: NavLinkItem;
  home: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headlineLines: string[];
      subheadline: string;
      image: string;
      alt: string;
      primaryCta: NavLinkItem;
      secondaryCta: NavLinkItem;
    };
    noticeRibbon: {
      text: string;
      linkLabel: string;
      linkTo: string;
    };
    intro: {
      statement: string;
      body: string;
      linkLabel: string;
      linkTo: string;
    };
    cycleOverview: {
      heading: string;
      stages: Array<{
        id: string;
        title: string;
        description: string;
      }>;
    };
    servicesPreview: {
      heading: string;
      items: Array<{
        title: string;
        description: string;
        to: string;
      }>;
    };
    faqPreview: {
      heading: string;
      ctaLabel: string;
      ctaTo: string;
      items: Array<{ question: string; answer: string }>;
    };
    branchPreview: {
      heading: string;
      body: string;
      ctaLabel: string;
      ctaTo: string;
      image: string;
      alt: string;
    };
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      caption: string;
      image: string;
      alt: string;
    };
    overview: {
      statement: string;
      columns: string[];
    };
    story: {
      badge: string;
      heading: string;
      paragraphs: string[];
    };
    missionVision: {
      mission: { badge: string; title: string; statement: string };
      vision: { badge: string; title: string; statement: string };
    };
    corporateTable: {
      heading: string;
      description: string;
      rows: Array<{ label: string; value: string; isPlaceholder: boolean }>;
    };
  };
  howItWorks: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      subtitle: string;
    };
    servicesOverview: {
      heading: string;
      intro: string;
      services: Array<{
        number: string;
        title: string;
        summary: string;
        detail: string;
      }>;
    };
    interactiveRing: {
      heading: string;
      subtitle: string;
      badge: string;
      memberCount: number;
      selectedTicket: number;
      steps: Array<{
        stepNumber: number;
        title: string;
        description: string;
        centerTop: string;
        centerMid: string;
        centerLow: string;
        mode: 'dim' | 'all-in' | 'winner';
      }>;
    };
    coreDefinitions: {
      subscriber: { title: string; body: string };
      ticket: { title: string; body: string };
    };
    conceptualStructure: {
      heading: string;
      badge: string;
      blocks: Array<{ label: string; description: string }>;
      footnote: string;
    };
    tenureContinuation: {
      heading: string;
      body: string;
      totalMonths: number;
      selectedMonth: number;
      legend: string[];
    };
    glossary: {
      heading: string;
      terms: Array<{ term: string; definition: string }>;
    };
    nextStep: {
      statement: string;
      ctaLabel: string;
      ctaTo: string;
    };
  };
  officeValues: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      subtitle: string;
    };
    values: {
      heading: string;
      items: Array<{ title: string; body: string }>;
    };
    customerCommitment: {
      heading: string;
      subtitle: string;
      pillars: Array<{
        title: string;
        description: string;
      }>;
    };
    officeShowcase: {
      heading: string;
      subtitle: string;
      badge: string;
      gallery: Array<{
        title: string;
        caption: string;
        image: string;
        alt: string;
      }>;
      facilities: Array<{
        title: string;
        detail: string;
        standard: string;
      }>;
    };
    supportLanes: {
      heading: string;
      general: {
        title: string;
        body: string;
        links: NavLinkItem[];
      };
      existingMember: {
        title: string;
        body: string;
        checklistItems: string[];
      };
      grievance: {
        title: string;
        body: string;
        steps: Array<{ title: string; detail: string }>;
      };
    };
    faqs: {
      heading: string;
      groups: Array<{
        groupTitle: string;
        items: Array<{ question: string; answer: string }>;
      }>;
    };
  };
  branches: {
    seoTitle: string;
    seoDescription: string;
    hero: {
      headline: string;
      subtitle: string;
      badge: string;
    };
    directoryNotice: string;
    locations: Array<{
      id: string;
      badge: string;
      name: string;
      area: string;
      address: string;
      hours: string;
      phone: string;
      facilities: string;
      image: string;
      alt: string;
    }>;
    contactChannels: {
      heading: string;
      subtitle: string;
      items: Array<{
        label: string;
        value: string;
        note: string;
        badge: string;
      }>;
    };
    visitNote: {
      heading: string;
      body: string;
      ctaLabel: string;
      ctaTo: string;
    };
  };
  disclosures: {
    seoTitle: string;
    seoDescription: string;
    headline: string;
    badge: string;
    sections: Array<{
      id: string;
      title: string;
      paragraphs: string[];
    }>;
  };
  footer: {
    statement: string;
    columns: NavLinkItem[][];
    finePrint: string[];
  };
}
