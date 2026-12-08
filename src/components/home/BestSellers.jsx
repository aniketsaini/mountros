import { useRef } from 'react';
import { Link } from 'react-router';
import ProductCard from '../ProductCard';
import Reveal from '../Reveal';
import { ArrowLeftIcon, ArrowRightIcon } from '../Icons';

export default function BestSellers({ products }) {
  const trackRef = useRef(null);

  // Arrows scroll the row by roughly one card.
  const scroll = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="section container" aria-labelledby="best-sellers-title">
      <Reveal className="section-head">
        <div>
          <span className="eyebrow">Most loved</span>
          <h2 id="best-sellers-title" className="section-title">
            Best Selling Perfumes
          </h2>
        </div>
        <div className="best-sellers__arrows">
          <button className="icon-btn" onClick={() => scroll(-1)} aria-label="Previous perfumes">
            <ArrowLeftIcon />
          </button>
          <button className="icon-btn" onClick={() => scroll(1)} aria-label="Next perfumes">
            <ArrowRightIcon />
          </button>
        </div>
      </Reveal>

      <Reveal>
        <ul className="best-sellers__track" ref={trackRef}>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="best-sellers__more">
        <Link to="/shop" className="btn btn--dark">
          View All <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
