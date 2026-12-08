import { Link } from 'react-router';
import { NAV_LINKS, SITE } from '../config/site';
import { FAMILIES } from '../data/products';
import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__brand">
          <Logo variant="light" />
          <p>
            Fine fragrances crafted from rare ingredients, made to be worn close and remembered long after.
          </p>
        </div>

        <div className="footer__links">
          <nav aria-label="Footer">
            <h2 className="footer__title">Explore</h2>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Scent families">
            <h2 className="footer__title">Scent families</h2>
            <ul>
              {FAMILIES.map((family) => (
                <li key={family.id}>
                  <Link to={`/shop?family=${family.id}`}>{family.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer__title">Get in touch</h2>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.social.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={SITE.social.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={SITE.social.pinterest} target="_blank" rel="noreferrer">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
