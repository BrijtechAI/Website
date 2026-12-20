/**
 * Consent gated analytics: Google Tag Manager plus GA4.
 * Nothing loads unless the visitor accepted cookies. IDs come from
 * .env.production (public values, committed) or the build environment.
 *
 * Double counting note: the site sends the GA4 config and page_view
 * events directly (VITE_GA_DIRECT_CONFIG=true by default). If the GTM
 * container also contains a GA4 pageview tag for the same measurement
 * ID, pageviews will double count. Either remove that tag from the
 * container or set VITE_GA_DIRECT_CONFIG=false.
 */
const GTM_ID = import.meta.env.VITE_GTM_ID as string | undefined;
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const GA_DIRECT = (import.meta.env.VITE_GA_DIRECT_CONFIG as string | undefined) !== 'false';
const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
const CONSENT_KEY = 'brijtech-cookie-consent';

export type ConsentChoice = 'accepted' | 'declined';

export function getConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'accepted' || v === 'declined' ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* storage unavailable, choice lasts for this page only */
  }
  window.dispatchEvent(new CustomEvent('brijtech:consent', { detail: choice }));
  if (choice === 'accepted') {
    initAnalytics();
    // Count the page the visitor is on when they accept.
    trackPageview(window.location.pathname);
  }
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

let started = false;

export function initAnalytics() {
  if (started || typeof window === 'undefined') return;
  if (getConsent() !== 'accepted') return;
  if (!GTM_ID && !GA_ID && !PLAUSIBLE_DOMAIN) return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // gtag.js expects the raw arguments object on the dataLayer.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const gtm = document.createElement('script');
    gtm.async = true;
    gtm.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(gtm);
  }

  if (GA_ID && GA_DIRECT) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    // SPA pageviews are sent manually on route change.
    window.gtag('config', GA_ID, { send_page_view: false });
  }

  if (PLAUSIBLE_DOMAIN) {
    const script = document.createElement('script');
    script.defer = true;
    script.dataset.domain = PLAUSIBLE_DOMAIN;
    script.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(script);
  }
}

export function trackPageview(path: string) {
  if (!started) return;
  if (GA_ID && GA_DIRECT && window.gtag) {
    window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href });
  }
  // Distinct event name so GTM triggers do not double count page_view.
  window.dataLayer?.push({ event: 'virtual_pageview', page_path: path });
  if (PLAUSIBLE_DOMAIN && window.plausible) {
    window.plausible('pageview');
  }
}

/** Conversion events: cta_click, form_submit, booking_click, chat_lead. */
export function trackEvent(name: string, props: Record<string, string> = {}) {
  if (!started) return;
  if (GA_ID && GA_DIRECT && window.gtag) window.gtag('event', name, props);
  window.dataLayer?.push({ event: name, ...props });
  if (PLAUSIBLE_DOMAIN && window.plausible) window.plausible(name, { props });
}
