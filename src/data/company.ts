/**
 * Company facts that must come from Akshat before they can be shown.
 * Every field starts empty and the matching section renders only when
 * filled, so the site never shows placeholder or invented proof.
 * See README, section "Switching on founder, proof and legal details".
 */
export interface Founder {
  name: string;
  title: string;
  photoUrl: string;
  linkedinUrl: string;
  bio: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ClientLogo {
  name: string;
  logoUrl: string;
  url?: string;
}

export interface DirectoryLink {
  label: string;
  url: string;
}

export const COMPANY = {
  /** Registered legal entity name, shown in footer and legal pages. */
  legalEntityName: '',
  /** Registered address, only shown if Akshat wants it public. */
  legalAddress: '',
  founder: null as Founder | null,
  testimonials: [] as Testimonial[],
  clientLogos: [] as ClientLogo[],
  directories: [] as DirectoryLink[],
};

export const WHATSAPP_URL =
  'https://wa.me/919782174123?text=' +
  encodeURIComponent('Hello BrijTech, I would like to talk about a project.');

export const LINKEDIN_URL = 'https://www.linkedin.com/company/brijtech';
