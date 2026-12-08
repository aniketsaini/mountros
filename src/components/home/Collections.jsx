import { Link } from 'react-router';
import PerfumeBottle from '../PerfumeBottle';
import Reveal from '../Reveal';
import { ArrowRightIcon } from '../Icons';

/** Three staggered cards with the section title tucked between them. */
export default function Collections({ products }) {
  const [first, second, third] = products;

  const card = (product) => (
    <Link to={`/shop/${product.slug}`} className="collections__card">
      <div className={`collections__visual tint-${product.bottle.tint}`}>
        <PerfumeBottle {...product.bottle} />
      </div>
      <span className="collections__name">{product.name}</span>
    </Link>
  );

  return (
    <section className="section container" aria-labelledby="collections-title">
      <Reveal className="collections__banner">
        <div>
          <span className="eyebrow">Collection</span>
          <h2>Explore the complete Mountros collection</h2>
          <p>Eight signature perfumes across four scent families.</p>
        </div>
        <Link to="/shop" className="btn btn--dark">
          Shop all <ArrowRightIcon />
        </Link>
      </Reveal>

      <Reveal className="collections__grid">
        <div className="collections__col">{card(first)}</div>
        <div className="collections__col collections__col--middle">
          <h2 id="collections-title" className="section-title">
            New
            <br />
            Arrivals
          </h2>
          {card(second)}
        </div>
        <div className="collections__col">{card(third)}</div>
      </Reveal>
    </section>
  );
}
