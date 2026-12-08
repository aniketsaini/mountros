import { Link } from 'react-router';
import Reveal from '../Reveal';
import { ArrowRightIcon } from '../Icons';
import { getNoteImage } from '../../data/noteImages';

export default function Families({ families }) {
  return (
    <section className="section container" aria-labelledby="families-title">
      <Reveal className="section-head section-head--center">
        <span className="eyebrow">Find your scent</span>
        <h2 id="families-title" className="section-title">
          Discover by Scent Family
        </h2>
      </Reveal>

      <Reveal as="ul" className="families__grid">
        {families.map((family) => (
          <li key={family.id}>
            <Link to={`/shop?family=${family.id}`} className="families__tile">
              <h3>{family.name}</h3>
              <p>{family.description}</p>
              {getNoteImage(family.id) && (
                <img className="families__image" src={getNoteImage(family.id)} alt="" loading="lazy" />
              )}
              <span className="families__arrow">
                <ArrowRightIcon />
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
