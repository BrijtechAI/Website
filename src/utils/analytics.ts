/**
 * Consent gated, env driven analytics.
 * Nothing loads unless the visitor accepted cookies AND an ID is set
 * in the build environment. See .env.example.
 */
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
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
  if (choice === 'accepted') initAnalytics();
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
  if (!GA_ID && !PLAUSIBLE_DOMAIN) return;
  started = true;

  if (GA_ID) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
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
  if (GA_ID && window.gtag) {
    window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href });
  }
  if (PLAUSIBLE_DOMAIN && window.plausible) {
    window.plausible('pageview');
  }
}

/** Conversion events: cta_click, form_submit, booking_click, chat_lead. */
export function trackEvent(name: string, props: Record<string, string> = {}) {
  if (!started) return;
  if (GA_ID && window.gtag) window.gtag('event', name, props);
  if (PLAUSIBLE_DOMAIN && window.plausible) window.plausible(name, { props });
}
