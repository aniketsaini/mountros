import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { getFamilies, getProducts } from '../services/api';
import { useAsync } from '../services/useAsync';
import Seo from '../components/Seo';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const SORTERS = {
  featured: { label: 'Featured', compare: (a, b) => Number(b.bestSeller) - Number(a.bestSeller) },
  'price-low': { label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  'price-high': { label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  rating: { label: 'Top rated', compare: (a, b) => b.rating - a.rating },
};

export default function Shop() {
  const { data: products } = useAsync(getProducts);
  const { data: families } = useAsync(getFamilies);

  // The chosen family lives in the URL (?family=floral) so it can be shared and bookmarked.
  const [searchParams, setSearchParams] = useSearchParams();
  const family = searchParams.get('family') ?? 'all';
  const [sort, setSort] = useState('featured');

  const visibleProducts = useMemo(() => {
    if (!products) return [];
    return products
      .filter((product) => family === 'all' || product.family === family)
      .sort(SORTERS[sort].compare);
  }, [products, family, sort]);

  const selectFamily = (id) => setSearchParams(id === 'all' ? {} : { family: id });

  return (
    <>
      <Seo
        title="Shop Perfumes"
        description="Shop the full Mountros collection of luxury Eau de Parfum: floral, woody, amber and fresh fragrances in 30, 50 and 100 ml."
        path="/shop"
      />

      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">The collection</span>
          <h1>Shop Perfumes</h1>
          <p className="lead">Eight signature scents, each composed to be worn close and remembered.</p>
        </div>
      </header>

      <section className="container section shop" aria-label="Products">
        <div className="shop__toolbar">
          <div className="shop__filters" role="group" aria-label="Filter by scent family">
            {[{ id: 'all', name: 'All' }, ...(families ?? [])].map((item) => (
              <button
                key={item.id}
                className={item.id === family ? 'is-active' : ''}
                aria-pressed={item.id === family}
                onClick={() => selectFamily(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <label className="shop__sort">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              {Object.entries(SORTERS).map(([id, sorter]) => (
                <option key={id} value={id}>
                  {sorter.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="shop__count" aria-live="polite">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'perfume' : 'perfumes'}
        </p>

        <ul className="shop__grid">
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
