// Canonical price facts. Shared by PricingSection (the visible page) and the
// /llms.txt routes, so an LLM reading the text file can never quote a price
// the site no longer charges.

export const BASE_PRICE_USD = 20;

export const INCLUDED = [
  'Original lyrics written from your memories',
  'A full studio-quality song',
  'Two versions to preview — keep your favorite',
  'MP3 download, yours forever',
  'A gift reveal page with its own access code',
];

export const ADDONS = [
  { name: '3 verses', price: '+$9.99', note: 'an extra verse, a longer song' },
  { name: '4 verses', price: '+$12.99', note: 'the fullest version of their story' },
  { name: 'Keep every version', price: '+$5.99', note: 'unlock all the takes we render' },
  { name: 'New genre', price: '+$12.99', note: 'same lyrics, reimagined in a fresh style' },
];

export const GIFT_PACKS = '1 for $1.99, 3 for $3.99, 10 for $9.99';
