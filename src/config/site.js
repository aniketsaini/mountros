// Central place for brand-wide settings. Change values here, not inside components.
export const SITE = {
  name: 'Mountros',
  tagline: 'Modern scents. Timeless elegance.',
  url: 'https://www.mountros.com', // TODO: replace with the real domain
  email: 'hello@mountros.com', // TODO: replace with the real contact email
  phone: '+91 00000 00000', // TODO: replace with the real phone number
  currency: 'INR',
  locale: 'en-IN',
  freeShippingAbove: 1999,
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    pinterest: 'https://www.pinterest.com/',
  },
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

const priceFormatter = new Intl.NumberFormat(SITE.locale, {
  style: 'currency',
  currency: SITE.currency,
  maximumFractionDigits: 0,
});

/** Formats a number as a price, e.g. 2499 -> ₹2,499 */
export const formatPrice = (amount) => priceFormatter.format(amount);
