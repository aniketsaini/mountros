import { useState } from 'react';
import { Link } from 'react-router';
import Reveal from '../Reveal';
import { ClockIcon, DropIcon, GiftIcon } from '../Icons';
import { getNoteImage } from '../../data/noteImages';

const LAYERS = [
  { id: 'top', label: 'Top notes', text: 'The first impression: bright and fleeting.' },
  { id: 'heart', label: 'Heart notes', text: 'The character of the perfume as it settles.' },
  { id: 'base', label: 'Base notes', text: 'The warm trail that stays on skin for hours.' },
];

const TINTS = ['blush', 'peach', 'cream'];

/** Tabbed "anatomy of a scent" section for one signature perfume. */
export default function ScentNotes({ product }) {
  const [activeId, setActiveId] = useState('heart');
  const active = LAYERS.find((layer) => layer.id === activeId);

  return (
    <section className="section container notes" aria-labelledby="notes-title">
      <Reveal className="section-head section-head--center">
        <span className="eyebrow">The signature</span>
        <h2 id="notes-title" className="section-title">
          {product.name}
          <br />
          Eau de Parfum
        </h2>
      </Reveal>

      <Reveal>
        <div className="notes__tabs" role="tablist" aria-label="Fragrance layers">
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              role="tab"
              id={`tab-${layer.id}`}
              aria-selected={layer.id === activeId}
              aria-controls="notes-panel"
              className={layer.id === activeId ? 'is-active' : ''}
              onClick={() => setActiveId(layer.id)}
            >
              {layer.label}
            </button>
          ))}
        </div>

        <ul className="notes__facts">
          <li>
            <ClockIcon />
            <div>
              <strong>Longevity</strong>
              <span>{product.longevity} on skin</span>
            </div>
          </li>
          <li>
            <DropIcon />
            <div>
              <strong>Concentration</strong>
              <span>Eau de Parfum</span>
            </div>
          </li>
          <li>
            <GiftIcon />
            <div>
              <strong>Sizes</strong>
              <span>{product.sizes.map((size) => `${size.ml} ml`).join(' · ')}</span>
            </div>
          </li>
        </ul>

        <div id="notes-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`}>
          <ul className="notes__grid" key={activeId}>
            {product.notes[activeId].map((note, index) => (
              <li key={note} className={`notes__tile tint-${TINTS[index % TINTS.length]}`}>
                <span>0{index + 1}</span>
                <h3>{note}</h3>
                {getNoteImage(note) && <img src={getNoteImage(note)} alt="" loading="lazy" />}
              </li>
            ))}
          </ul>
          <p className="notes__caption">
            {active.text} <Link to={`/shop/${product.slug}`}>Discover {product.name}</Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
