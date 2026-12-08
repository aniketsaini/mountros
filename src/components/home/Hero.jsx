import { Link } from 'react-router';
import Logo from '../Logo';
import { ArrowRightIcon } from '../Icons';
import bannerUrl from '../../assets/web/hero-banner.webp';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-label="Welcome to Mountros">
      {/* Decorative photo: ivory ranunculus on burgundy */}
      <img
        className="hero__image"
        src={bannerUrl}
        alt=""
        width="1672"
        height="941"
        fetchPriority="high"
        decoding="async"
      />

      <div className="container hero__content">
        <p className="hero__tagline">
          Modern scents.
          <br />
          Timeless elegance.
        </p>
        <h1 className="hero__title">
          <Logo variant="light" />
          <span className="sr-only"> – luxury perfumes and fine fragrances</span>
        </h1>
        <p className="hero__text">
          Fine fragrances composed around rare flowers, warm woods and golden amber.
        </p>
        <Link to="/shop" className="btn btn--light">
          Explore Collection <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
