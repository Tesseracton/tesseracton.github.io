'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const measurementId = 'G-PHM2NY375K';
const preferenceKey = 'tesseracton.analytics-consent.v2';
const clarityProjectId = 'znen3s3nof';
const disableKey = `ga-disable-${measurementId}` as const;
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

type Preference = 'accepted' | 'rejected' | null;
type Clarity = {
  (command: 'consentv2', consent: { ad_Storage: 'denied'; analytics_Storage: 'granted' | 'denied' }): void;
  q?: IArguments[];
};
type AnalyticsWindow = Window & {
  [disableKey]?: boolean;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: Clarity;
};

function parsePreference(value: string | null): Preference {
  return value === 'accepted' || value === 'rejected' ? value : null;
}

function stopAnalytics() {
  const browser: AnalyticsWindow = window;
  const wasEnabled = browser[disableKey] === false;
  browser[disableKey] = true;
  if (wasEnabled) browser.gtag?.('consent', 'update', deniedConsent);

  for (const name of ['_ga', `_ga_${measurementId.slice(2)}`, '_clck', '_clsk']) {
    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; Domain=${window.location.hostname}`;
  }
}

function startClarity(browser: AnalyticsWindow) {
  if (browser.clarity) return;

  const clarity: Clarity = function () {
    (clarity.q ??= []).push(arguments);
  };
  browser.clarity = clarity;
  clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.clarity.ms/tag/${clarityProjectId}`;
  tag.referrerPolicy = 'no-referrer';
  document.head.append(tag);
}

function withdrawClarity() {
  const browser: AnalyticsWindow = window;
  if (!browser.clarity) return;

  browser.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  // Clarity can continue in cookieless mode after denial. Reload without either tag.
  browser.location.reload();
}

export function AnalyticsConsent({ productionOrigin }: { productionOrigin: string }) {
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);
  const [preference, setPreference] = useState<Preference>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tagReady, setTagReady] = useState(false);
  const initialized = useRef(false);
  const lastLocation = useRef<string | null>(null);
  const pendingViews = useRef<{ page_location: string; page_referrer: string }[]>([]);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const rejectButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.location.origin !== productionOrigin) return;

    try {
      const saved = parsePreference(window.localStorage.getItem(preferenceKey));
      const previouslyRejected = window.localStorage.getItem('tesseracton.analytics-consent.v1') === 'rejected';
      setPreference(saved ?? (previouslyRejected ? 'rejected' : null));
    } catch {
      // The choice can still be applied for this visit when storage is blocked.
    }
    setAvailable(true);

    const syncPreference = (event: StorageEvent) => {
      if (event.storageArea !== window.localStorage || (event.key !== preferenceKey && event.key !== null)) return;
      const next = parsePreference(event.newValue);
      if (next !== 'accepted') {
        stopAnalytics();
        withdrawClarity();
      }
      setPreference(next);
    };
    window.addEventListener('storage', syncPreference);
    return () => window.removeEventListener('storage', syncPreference);
  }, [productionOrigin]);

  useEffect(() => {
    if (!available) return;
    if (preference !== 'accepted') {
      stopAnalytics();
      lastLocation.current = null;
      pendingViews.current = [];
      return;
    }

    const browser: AnalyticsWindow = window;
    startClarity(browser);
    browser[disableKey] = false;
    if (!initialized.current) {
      browser.dataLayer ??= [];
      browser.gtag = function () {
        browser.dataLayer?.push(arguments);
      };
      browser.gtag('consent', 'default', deniedConsent);
    }
    browser.gtag?.('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });

    if (!initialized.current) {
      initialized.current = true;
      browser.gtag?.('js', new Date());
      browser.gtag?.('config', measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });

      const tag = document.createElement('script');
      tag.async = true;
      tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      tag.referrerPolicy = 'no-referrer';
      tag.onload = () => setTagReady(true);
      document.head.append(tag);
    }
  }, [available, preference]);

  useEffect(() => {
    if (!available || preference !== 'accepted') return;
    const browser: AnalyticsWindow = window;
    if (browser[disableKey] || !pathname) return;

    const location = `${productionOrigin}${pathname}`;
    if (lastLocation.current !== location) {
      const referrer = lastLocation.current || (document.referrer ? new URL(document.referrer).origin : '');
      pendingViews.current.push({ page_location: location, page_referrer: referrer });
      lastLocation.current = location;
    }

    if (tagReady) {
      for (const view of pendingViews.current) {
        browser.gtag?.('event', 'page_view', { send_to: measurementId, ...view });
      }
      pendingViews.current = [];
    }
  }, [available, pathname, preference, productionOrigin, tagReady]);

  useEffect(() => {
    if (settingsOpen) rejectButton.current?.focus();
  }, [settingsOpen]);

  function choose(next: Exclude<Preference, null>) {
    if (next === 'rejected') stopAnalytics();
    try {
      window.localStorage.setItem(preferenceKey, next);
    } catch {
      // Keep using the in-memory choice for this visit.
    }
    if (next === 'rejected') withdrawClarity();
    setPreference(next);
    setSettingsOpen(false);
    if (settingsOpen) settingsButton.current?.focus();
  }

  if (!available) return null;
  const showChoices = preference === null || settingsOpen;

  return (
    <>
      <button
        ref={settingsButton}
        type="button"
        className="control"
        aria-expanded={showChoices}
        aria-controls={showChoices ? 'analytics-cookie-settings' : undefined}
        onClick={() => setSettingsOpen(true)}
      >
        Cookie settings
      </button>
      {showChoices && (
        <section
          id="analytics-cookie-settings"
          aria-labelledby="analytics-cookie-heading"
          className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-lg border border-line bg-canvas p-4 font-sans text-sm text-ink shadow-lg sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          <h2 id="analytics-cookie-heading" className="type-label">Analytics cookies</h2>
          <p className="mt-2 text-secondary">
            With your permission, Google Analytics measures page visits and Microsoft Clarity records
            how visitors interact with pages. Sensitive form content is masked.
            You can change your choice anytime in Cookie settings.
          </p>
          {preference && <p className="mt-2 text-secondary">Current choice: analytics {preference}.</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button ref={rejectButton} type="button" className="control" onClick={() => choose('rejected')}>
              Reject analytics
            </button>
            <button type="button" className="control" onClick={() => choose('accepted')}>
              Accept analytics
            </button>
            {preference && (
              <button type="button" className="control" onClick={() => {
                setSettingsOpen(false);
                settingsButton.current?.focus();
              }}>
                Close
              </button>
            )}
          </div>
        </section>
      )}
    </>
  );
}
