import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { formatPrice, SITE } from '../config/site';
import { useCart } from '../context/CartContext';
import { getProductBySlug, getProducts } from '../services/api';
import { useAsync } from '../services/useAsync';
import Seo from '../components/Seo';
import PerfumeBottle from '../components/PerfumeBottle';
import ProductCard from '../components/ProductCard';
import { StarIcon, TruckIcon } from '../components/Icons';
import NotFound from './NotFound';
import './Shop.css'; // re-uses the product grid for "You may also like"
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const { data: product, loading } = useAsync(() => getProductBySlug(slug), [slug]);
  const { data: allProducts } = useAsync(getProducts);

  const [size, setSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // When the product loads (or changes), preselect the size matching the headline price.
  useEffect(() => {
    if (!product) return;
    setSize(product.sizes.find((item) => item.price === product.price) ?? product.sizes[0]);
    setQuantity(1);
  }, [product]);

  if (loading) return <div style={{ minHeight: '100vh' }} />;
  if (!product) return <NotFound />;

  const related = (allProducts ?? []).filter((item) => item.slug !== product.slug).slice(0, 4);
  const activeSize = size ?? product.sizes[0];

  // Product structured data: lets Google show price and rating in results.
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${SITE.name} ${product.name} Eau de Parfum`,
    description: product.description,
    brand: { '@type': 'Brand', name: SITE.name },
    category: 'Perfume',
    offers: {
      '@type': 'Offer',
      url: `${SITE.url}/shop/${product.slug}`,
      priceCurrency: SITE.currency,
      price: product.price,
      availability: 'https://schema.org/InStock',
    },
    // Add `aggregateRating` here once real customer reviews come from the backend.
  };

  return (
    <>
      <Seo
        title={`${product.name} Eau de Parfum`}
        description={`${product.tagline}. ${product.description}`}
        path={`/shop/${product.slug}`}
        jsonLd={productJsonLd}
      />

      <div className="container product">
        <nav className="product__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product__grid">
          <div className={`product__visual tint-${product.bottle.tint}`}>
            <PerfumeBottle {...product.bottle} />
          </div>

          <div className="product__info">
            <span className="eyebrow">{product.family} · Eau de Parfum</span>
            <h1>{product.name}</h1>
            <p className="product__tagline">{product.tagline}</p>

            {/* Sample rating from placeholder data; connect to real reviews later. */}
            <p className="product__rating">
              <StarIcon /> {product.rating} <span>({product.reviews} reviews)</span>
            </p>

            <p className="product__price">
              {formatPrice(activeSize.price)}
              {product.oldPrice && activeSize.price === product.price && <s>{formatPrice(product.oldPrice)}</s>}
            </p>

            <p className="product__description">{product.description}</p>

            <fieldset className="product__sizes">
              <legend>Size</legend>
              {product.sizes.map((item) => (
                <button
                  key={item.ml}
                  className={item.ml === activeSize.ml ? 'is-active' : ''}
                  aria-pressed={item.ml === activeSize.ml}
                  onClick={() => setSize(item)}
                >
                  {item.ml} ml
                </button>
              ))}
            </fieldset>

            <div className="product__buy">
              <div className="product__qty">
                <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity">
                  +
                </button>
              </div>
              <button className="btn btn--burgundy" onClick={() => addItem(product, activeSize, quantity)}>
                Add to cart · {formatPrice(activeSize.price * quantity)}
              </button>
            </div>

            <p className="product__shipping">
              <TruckIcon /> Free shipping on orders above {formatPrice(SITE.freeShippingAbove)}
            </p>

            <dl className="product__notes">
              <div>
                <dt>Top notes</dt>
                <dd>{product.notes.top.join(', ')}</dd>
              </div>
              <div>
                <dt>Heart notes</dt>
                <dd>{product.notes.heart.join(', ')}</dd>
              </div>
              <div>
                <dt>Base notes</dt>
                <dd>{product.notes.base.join(', ')}</dd>
              </div>
              <div>
                <dt>Longevity</dt>
                <dd>{product.longevity}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <section className="container section" aria-labelledby="related-title">
        <div className="section-head">
          <h2 id="related-title" className="section-title">
            You may also like
          </h2>
        </div>
        <ul className="shop__grid">
          {related.map((item) => (
            <li key={item.id}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
