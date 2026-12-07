import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PricingServiceOption } from '../data/siteData';
import {
  LAUNCH_AMPLIFY_GROUP,
  PRICING_CATEGORIES,
  PRICING_PACKAGES,
  PricingCategory,
  PricingCurrency,
  PricingPackageItem,
} from '../data/pricingPackagesData';
import { assetUrl } from '../utils/assetUrl';
import { PricingHeroExperience } from '../components/PricingHeroExperience';
import { PricingFilterBar } from '../components/pricing/PricingFilterBar';
import { PricingCard } from '../components/pricing/PricingCard';
import { Adoption360Spotlight } from '../components/pricing/Adoption360Spotlight';
import { PackageDetailDrawer } from '../components/pricing/PackageDetailDrawer';
import { SeoFaqSection } from '../components/SeoFaqSection';
import { PRICING_FAQS } from '../seo/routeMeta';
import './PricingPage.css';

const LEGACY_SERVICE_TO_PACKAGE: Record<
  PricingServiceOption['id'],
  { category: PricingCategory; packageId: string }
> = {
  diagnostic: { category: 'Discover', packageId: 'discover' },
  strategy: { category: 'Design', packageId: 'design' },
  'ai-prototype': { category: 'Design', packageId: 'design' },
  transformation: { category: 'Adoption 360', packageId: 'adoption-360' },
  'design-leadership': { category: 'Grow', packageId: 'grow' },
  'embedded-partnership': { category: 'Grow', packageId: 'grow' },
};

function resolveInitialCategory(
  categoryParam: string | null,
  serviceParam: string | null
): PricingCategory {
  if (categoryParam) {
    const norm = categoryParam.trim().toLowerCase();
    if (norm === 'all' || norm === 'all packages') return 'All Packages';
    const matchedCat = PRICING_CATEGORIES.find(
      (c) => c.toLowerCase() === norm
    );
    if (matchedCat) return matchedCat;
  }
  if (serviceParam && serviceParam in LEGACY_SERVICE_TO_PACKAGE) {
    return LEGACY_SERVICE_TO_PACKAGE[serviceParam as PricingServiceOption['id']].category;
  }
  return 'All Packages';
}

export const PricingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const packagesRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const stageVideoRef = useRef<HTMLVideoElement>(null);
  const stageMediaRef = useRef<HTMLDivElement>(null);

  const serviceParam = searchParams.get('service');
  const categoryParam = searchParams.get('category');
  const currencyParam = searchParams.get('currency')?.toUpperCase();

  const [activeCategory, setActiveCategory] = useState<PricingCategory>(() =>
    resolveInitialCategory(categoryParam, serviceParam)
  );
  const [currency, setCurrency] = useState<PricingCurrency>(
    currencyParam === 'USD' ? 'USD' : 'AED'
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(() => {
    if (serviceParam && serviceParam in LEGACY_SERVICE_TO_PACKAGE) {
      return LEGACY_SERVICE_TO_PACKAGE[serviceParam as PricingServiceOption['id']].packageId;
    }
    return null;
  });
  const [activeDetailPkg, setActiveDetailPkg] = useState<PricingPackageItem | null>(null);

  useEffect(() => {
    if (categoryParam || serviceParam) {
      setActiveCategory(resolveInitialCategory(categoryParam, serviceParam));
    }
    if (serviceParam && serviceParam in LEGACY_SERVICE_TO_PACKAGE) {
      setHighlightedId(
        LEGACY_SERVICE_TO_PACKAGE[serviceParam as PricingServiceOption['id']].packageId
      );
    }
  }, [categoryParam, serviceParam]);

  useEffect(() => {
    if (currencyParam === 'AED' || currencyParam === 'USD') {
      setCurrency(currencyParam);
    }
  }, [currencyParam]);

  const visiblePackages = useMemo(() => {
    if (activeCategory === 'All Packages') return PRICING_PACKAGES;
    return PRICING_PACKAGES.filter((pkg) => pkg.category === activeCategory);
  }, [activeCategory]);

  const coreStandardPackages = useMemo(
    () =>
      visiblePackages.filter(
        (pkg) => pkg.group === 'core' && !pkg.featured
      ),
    [visiblePackages]
  );

  const flagshipPackage = useMemo(
    () => visiblePackages.find((pkg) => pkg.featured) ?? null,
    [visiblePackages]
  );

  const launchAmplifyPackages = useMemo(
    () => visiblePackages.filter((pkg) => pkg.group === 'launch-amplify'),
    [visiblePackages]
  );

  const handleSelectServiceId = (serviceId: PricingServiceOption['id']) => {
    const mapped = LEGACY_SERVICE_TO_PACKAGE[serviceId];
    if (!mapped) return;
    setActiveCategory(mapped.category);
    setHighlightedId(mapped.packageId);
  };

  const handleScrollToPackages = () => {
    packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenDetails = (pkg: PricingPackageItem, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    setActiveDetailPkg(pkg);
  };

  const handleCloseDetails = () => {
    setActiveDetailPkg(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleCategoryChange = (category: PricingCategory) => {
    setActiveCategory(category);
    setHighlightedId(null);
  };

  const isSingleCoreView =
    activeCategory === 'Discover' ||
    activeCategory === 'Design' ||
    activeCategory === 'Grow';

  useEffect(() => {
    const video = stageVideoRef.current;
    const media = stageMediaRef.current;
    if (!video || !media) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(connection?.saveData);
    const isMobile = window.innerWidth < 768;

    video.defaultMuted = true;
    video.muted = true;

    if (prefersReducedMotion || saveData) {
      video.preload = 'none';
      video.pause();
      return;
    }

    if (isMobile) {
      video.preload = 'none';
      video.pause();

      let sourceAttached = Boolean(video.getAttribute('src'));
      let hasUserScrolled = window.scrollY > 40;
      let isNearViewport = false;

      const isMediaNearViewport = () => {
        const rect = media.getBoundingClientRect();
        return rect.top < window.innerHeight + 300 && rect.bottom > -300;
      };

      const activateVideo = () => {
        if (!sourceAttached) {
          sourceAttached = true;
          video.src = assetUrl('Aura%20Animate.mp4');
          video.preload = 'auto';
          video.load();
        }
        video.play().catch(() => {});
      };

      const markVideoReady = () => {
        video.classList.add('is-ready');
        if (hasUserScrolled && isNearViewport && video.paused) {
          video.play().catch(() => {});
        }
      };

      if (video.readyState >= 2) {
        markVideoReady();
      }
      video.addEventListener('loadeddata', markVideoReady);
      video.addEventListener('canplay', markVideoReady);
      video.addEventListener('playing', markVideoReady);

      const onScroll = () => {
        if (window.scrollY > 40) {
          hasUserScrolled = true;
        }
        if (!hasUserScrolled) return;
        isNearViewport = isMediaNearViewport();
        if (isNearViewport) {
          activateVideo();
        } else {
          video.pause();
        }
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isNearViewport = entry.isIntersecting;

          if (entry.isIntersecting && hasUserScrolled) {
            activateVideo();
          } else {
            video.pause();
          }
        },
        { rootMargin: '300px 0px', threshold: 0.01 }
      );

      window.addEventListener('scroll', onScroll, { passive: true });
      observer.observe(media);

      return () => {
        observer.disconnect();
        video.pause();
        window.removeEventListener('scroll', onScroll);
        video.removeEventListener('loadeddata', markVideoReady);
        video.removeEventListener('canplay', markVideoReady);
        video.removeEventListener('playing', markVideoReady);
      };
    }

    const markVideoReady = () => {
      video.classList.add('is-ready');
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    if (video.readyState >= 2) {
      markVideoReady();
    }
    video.addEventListener('loadeddata', markVideoReady);
    video.addEventListener('canplay', markVideoReady);
    video.addEventListener('playing', markVideoReady);

    if (!video.getAttribute('src')) {
      video.src = assetUrl('Aura%20Animate.mp4');
      video.preload = 'auto';
      video.load();
    }

    video.play().catch(() => {});

    return () => {
      video.pause();
      video.removeEventListener('loadeddata', markVideoReady);
      video.removeEventListener('canplay', markVideoReady);
      video.removeEventListener('playing', markVideoReady);
    };
  }, []);

  return (
    <main className="pricing-page">
      <section className="prc-unified-stage" aria-label="AuraLab Pricing and Engagement Packages">
        {/* Continuous Atmospheric Video + Scrim Backdrop */}
        <div ref={stageMediaRef} className="prc-stage-media" aria-hidden="true">
          <img
            className="prc-stage-poster"
            src={assetUrl('aura-cards-pricing-poster.avif')}
            alt=""
            width={887}
            height={1774}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <video
            ref={stageVideoRef}
            className="prc-stage-video"
            poster={assetUrl('aura-cards-pricing-poster.avif')}
            loop
            muted
            playsInline
            preload="none"
            autoPlay
          />
        </div>

        <div className="pricing-studio-grid-bg" aria-hidden="true" />

        <div className="prc-unified-shell">
          <PricingHeroExperience
            currency={currency}
            onCurrencyChange={setCurrency}
            onSelectServiceId={handleSelectServiceId}
            onScrollToPackages={handleScrollToPackages}
          />

          <div ref={packagesRef} className="prc-packages-region">
            <PricingFilterBar
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
              currency={currency}
              onCurrencyChange={setCurrency}
              visibleCount={visiblePackages.length}
            />

            <div
              id="pricing-packages-panel"
              key={activeCategory}
              className="pricing-detail prc-packages-stack"
              role="tabpanel"
            >
              {coreStandardPackages.length > 0 && (
                <div
                  className={`prc-cards-grid ${
                    isSingleCoreView ? 'prc-cards-grid--single' : 'prc-cards-grid--core'
                  }`}
                >
                  {coreStandardPackages.map((pkg) => (
                    <PricingCard
                      key={pkg.id}
                      pkg={pkg}
                      currency={currency}
                      isHighlighted={highlightedId === pkg.id}
                      onViewDetails={handleOpenDetails}
                    />
                  ))}
                </div>
              )}

              {flagshipPackage && (
                <Adoption360Spotlight
                  pkg={flagshipPackage}
                  currency={currency}
                  isHighlighted={highlightedId === flagshipPackage.id}
                  onViewDetails={handleOpenDetails}
                />
              )}

              {launchAmplifyPackages.length > 0 && (
                <div className="prc-group-block" aria-labelledby="prc-launch-amplify-heading">
                  <div className="prc-group-head">
                    <span className="prc-section-kicker">/ {LAUNCH_AMPLIFY_GROUP.eyebrow}</span>
                    <h2 id="prc-launch-amplify-heading" className="prc-group-title">
                      {LAUNCH_AMPLIFY_GROUP.title}
                    </h2>
                    <p className="prc-group-positioning">{LAUNCH_AMPLIFY_GROUP.positioning}</p>
                  </div>

                  <div className="prc-cards-grid prc-cards-grid--two">
                    {launchAmplifyPackages.map((pkg) => (
                      <PricingCard
                        key={pkg.id}
                        pkg={pkg}
                        currency={currency}
                        isHighlighted={highlightedId === pkg.id}
                        onViewDetails={handleOpenDetails}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="pricing-scope-disclaimer">
              Indicative scopes in {currency} ({currency === 'USD' ? 'converted from AED at 3.6725' : 'switchable to USD'}). Final pricing depends on project complexity and timeline.
            </p>
          </div>
        </div>
      </section>

      <PackageDetailDrawer
        pkg={activeDetailPkg}
        currency={currency}
        onClose={handleCloseDetails}
      />

      <SeoFaqSection
        kicker="/ PRICING & ENGAGEMENT FAQ"
        heading="Questions about scopes & pricing."
        items={PRICING_FAQS}
        theme="dark"
      />
    </main>
  );
};
