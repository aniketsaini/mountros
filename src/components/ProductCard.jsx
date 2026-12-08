import { Link } from 'react-router';
import { formatPrice } from '../config/site';
import { useCart } from '../context/CartContext';
import PerfumeBottle from './PerfumeBottle';
import { BagIcon } from './Icons';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  // Quick-add uses the size that matches the headline price.
  const defaultSize = product.sizes.find((size) => size.price === product.price) ?? product.sizes[0];

  return (
    <article className="product-card">
      <div className={`product-card__visual tint-${product.bottle.tint}`}>
        {product.isNew && <span className="product-card__badge">New</span>}
        {product.oldPrice && <span className="product-card__badge product-card__badge--sale">Offer</span>}

        <Link to={`/shop/${product.slug}`} aria-label={`View ${product.name}`} className="product-card__link">
          <PerfumeBottle {...product.bottle} />
        </Link>

        <button
          className="product-card__add"
          onClick={() => addItem(product, defaultSize)}
          aria-label={`Add ${product.name} ${defaultSize.ml} ml to cart`}
        >
          <BagIcon />
        </button>
      </div>

      <div className="product-card__body">
        <div>
          <h3 className="product-card__name">
            <Link to={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="product-card__tagline">{product.tagline}</p>
        </div>
        <p className="product-card__price">
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}
