import { Link } from 'react-router';
import { formatPrice, SITE } from '../../config/site';
import PerfumeBottle from '../PerfumeBottle';
import Reveal from '../Reveal';
import { ArrowRightIcon, TruckIcon } from '../Icons';
import bouquetUrl from '../../assets/web/bouquet.webp';

/** Soft gradient band that spotlights one perfume. */
export default function FeatureStory({ product }) {
  return (
    <section className="feature" aria-labelledby="feature-title">
      <div className="container feature__grid">
        <Reveal className="feature__card">
          <img className="feature__flowers" src={bouquetUrl} alt="" width="900" height="1200" loading="lazy" />
          <PerfumeBottle {...product.bottle} />
          <Link to={`/shop/${product.slug}`} className="feature__tag">
            <span>{product.name}</span>
            <strong>
              {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
              {formatPrice(product.price)}
            </strong>
          </Link>
        </Reveal>

        <Reveal className="feature__text">
          <h2 id="feature-title">
            Discover a world of timeless fragrance — scents that reflect your essence and personal style.
          </h2>
          <p className="lead">
            Every Mountros perfume begins with a single feeling and is built, note by note, until it wears
            like a memory. Find the one that feels like you.
          </p>
          <div className="feature__actions">
            <Link to={`/shop/${product.slug}`} className="btn btn--dark">
              Shop {product.name} <ArrowRightIcon />
            </Link>
            <div className="feature__shipping">
              <span>
                <TruckIcon />
              </span>
              <div>
                <strong>Free shipping</strong>
                <small>On orders above {formatPrice(SITE.freeShippingAbove)}</small>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
