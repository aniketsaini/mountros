import { SITE } from '../config/site';
import { getFamilies, getProducts } from '../services/api';
import { useAsync } from '../services/useAsync';
import Seo from '../components/Seo';
import Hero from '../components/home/Hero';
import Perks from '../components/home/Perks';
import BestSellers from '../components/home/BestSellers';
import FeatureStory from '../components/home/FeatureStory';
import ScentNotes from '../components/home/ScentNotes';
import Families from '../components/home/Families';
import Collections from '../components/home/Collections';
import './Home.css';

// Structured data that tells search engines who the brand is.
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/og-image.jpg`,
  sameAs: Object.values(SITE.social),
};

export default function Home() {
  const { data: products } = useAsync(getProducts);
  const { data: families } = useAsync(getFamilies);

  const bySlug = (slug) => products?.find((product) => product.slug === slug);

  return (
    <>
      <Seo
        description="Mountros crafts modern luxury perfumes with timeless elegance. Discover long-lasting floral, woody, amber and fresh fragrances."
        path="/"
        jsonLd={organizationJsonLd}
      />

      <Hero />
      <Perks />

      {products && families && (
        <>
          <BestSellers products={products.filter((product) => product.bestSeller)} />
          <FeatureStory product={bySlug('rose-summit')} />
          <ScentNotes product={bySlug('ivory-bloom')} />
          <Families families={families} />
          <Collections products={[bySlug('ivory-bloom'), bySlug('santal-mist'), bySlug('midnight-oud')]} />
        </>
      )}
    </>
  );
}
