import { formatPrice, SITE } from '../../config/site';
import { ClockIcon, DropIcon, GiftIcon, TruckIcon } from '../Icons';

// Edit this list to change the four promises under the hero.
const PERKS = [
  { icon: <TruckIcon />, title: 'Free shipping', text: `On orders above ${formatPrice(SITE.freeShippingAbove)}` },
  { icon: <DropIcon />, title: 'Eau de Parfum', text: 'Rich, concentrated blends' },
  { icon: <ClockIcon />, title: 'Long lasting', text: 'Made to stay from day to night' },
  { icon: <GiftIcon />, title: 'Gift ready', text: 'Wrapped by hand in every order' },
];

export default function Perks() {
  return (
    <section className="perks" aria-label="Why Mountros">
      <ul className="container perks__list">
        {PERKS.map((perk) => (
          <li key={perk.title} className="perks__item">
            <span className="perks__icon">{perk.icon}</span>
            <div>
              <strong>{perk.title}</strong>
              <span>{perk.text}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
