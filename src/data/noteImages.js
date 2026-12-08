// Pictures for fragrance notes and scent families.
// Every image in assets/web/notes is picked up automatically and matched by
// file name: "Lily of the valley" -> lily-of-the-valley.webp, "Woody" -> woody.webp.
const files = import.meta.glob('../assets/web/notes/*.webp', { eager: true, import: 'default' });

const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
);

/** Returns the image URL for a note or family name, or undefined if there is none. */
export function getNoteImage(name) {
  return images[name.trim().toLowerCase().replace(/\s+/g, '-')];
}
