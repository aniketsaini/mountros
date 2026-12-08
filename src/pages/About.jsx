import { Link } from 'react-router';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import bloomUrl from '../assets/web/bloom-burgundy.webp';
import './About.css';

// NOTE: brand story text is draft copy. Replace with the founder's own words.
const VALUES = [
  { title: 'Rare ingredients', text: 'We choose each note for its character, never for its cost.' },
  { title: 'Slow craft', text: 'Every blend rests and matures before it is bottled.' },
  { title: 'Made to last', text: 'Eau de Parfum concentration, so your scent stays with you.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="Our Story"
        description="The story behind Mountros: modern perfumes with timeless elegance, composed slowly from rare ingredients."
        path="/about"
      />

      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Our story</span>
          <h1>Scent is the most beautiful thing you can wear</h1>
          <p className="lead">Mountros was born from a simple wish: perfume that feels personal, elegant and unforgettable.</p>
        </div>
      </header>

      <section className="container section about__story">
        <Reveal className="about__visual">
          <img
            src={bloomUrl}
            alt="An ivory ranunculus in full bloom against deep burgundy"
            width="1100"
            height="1100"
            loading="lazy"
          />
        </Reveal>

        <Reveal className="about__text">
          <span className="eyebrow">The house of Mountros</span>
          <h2 className="section-title">Modern scents, timeless elegance</h2>
          <p>
            We believe a perfume should feel like a signature: something quietly yours. That is why every
            Mountros fragrance starts with a feeling, and is composed patiently around it.
          </p>
          <p>
            From soft white florals to deep, glowing ambers, each scent is balanced to open beautifully,
            settle warmly and linger for hours.
          </p>
          <Link to="/shop" className="btn btn--dark">
            Explore the collection
          </Link>
        </Reveal>
      </section>

      <section className="about__values" aria-label="What we believe in">
        <ul className="container">
          {VALUES.map((value, index) => (
            <Reveal as="li" key={value.title}>
              <span>0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
