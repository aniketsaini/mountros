// Data layer.
//
// Components never import the data files directly; they call these functions.
// Today they resolve local data. When the Node.js backend is ready, replace the
// bodies with fetch() calls (examples in comments) and nothing else changes.

import { FAMILIES, PRODUCTS } from '../data/products';

// const API_URL = import.meta.env.VITE_API_URL; // e.g. https://api.mountros.com

export async function getProducts() {
  // return (await fetch(`${API_URL}/products`)).json();
  return PRODUCTS;
}

export async function getProductBySlug(slug) {
  // return (await fetch(`${API_URL}/products/${slug}`)).json();
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

export async function getFamilies() {
  return FAMILIES;
}

export async function sendContactMessage(message) {
  // return fetch(`${API_URL}/contact`, { method: 'POST', body: JSON.stringify(message), headers: { 'Content-Type': 'application/json' } });
  console.info('Contact message (no backend yet):', message);
  return { ok: true };
}
