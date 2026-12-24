// Single place for vendor facts and external links.
// Every value still marked TODO must be filled in before the Marketplace listing is submitted;
// `npm run check` fails while any TODO remains in the built site.

export const SITE = {
  name: 'Canopy',
  listingName: 'Canopy — Work Item Trees for Jira',
  tagline: 'See all your Jira work as one living tree, with progress and totals — across projects.',
  // Marketplace listing URL (all "Try it free" buttons). Known after vendor registration.
  marketplaceUrl: 'https://marketplace.atlassian.com/search?query=Canopy%20work%20item%20trees',
  marketplacePricingUrl: 'https://marketplace.atlassian.com/search?query=Canopy%20work%20item%20trees',
};

export const VENDOR = {
  legalName: 'Dmytro Sednivets',
  address: '5B Lech and Maria Kaczynski St, Batumi, Ajaria 6000, Georgia',
  supportEmail: 'support@canopy-trees.com',
  // Promised first-response time, shown on /support and in the listing.
  responseTime: '1 business day',
  supportHours: 'Monday–Friday, 9:00–18:00 Georgia time (UTC+4)',
};

export const LEGAL = {
  privacyEffective: '24 December 2026',
  eulaStandard: true, // listing uses the Atlassian Marketplace standard EULA
};

export const NAV = [
  { href: 'features/', label: 'Features' },
  { href: 'pricing/', label: 'Pricing' },
  { href: 'docs/', label: 'Docs' },
  { href: 'security/', label: 'Security' },
  { href: 'support/', label: 'Support' },
];

/** Prefix an internal path with the deployment base ("/" on canopy-trees.com). */
export function u(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}
