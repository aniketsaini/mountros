import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { NAV_LINKS } from '../config/site';
import { useCart } from '../context/CartContext';
import Logo from './Logo';
import { BagIcon, CloseIcon, MenuIcon } from './Icons';
import './Header.css';

export default function Header() {
  const { pathname } = useLocation();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The header sits on a dark backdrop (so it needs the light logo and ivory
  // text) while it floats over the home hero, and whenever the page is
  // scrolled and it turns burgundy.
  const onDark = !menuOpen && (scrolled || pathname === '/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The glass pill behind the current nav link. Its position is measured from
  // the active link, so it glides across when the page changes.
  const listRef = useRef(null);
  const [pill, setPill] = useState(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const measure = () => {
      const active = list.querySelector('a.active');
      setPill(active ? { left: active.offsetLeft, width: active.offsetWidth } : null);
    };
    measure();
    // Re-measure when the nav changes size (fonts loading, window resize).
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [pathname]);

  // Skip the glide on first paint, so the pill does not fly in from the edge.
  const [pillReady, setPillReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setPillReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={`header ${onDark ? 'header--on-dark' : ''} ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="Mountros home">
          <Logo variant={onDark ? 'light' : 'dark'} />
        </Link>

        <nav className={`header__nav ${menuOpen ? 'is-open' : ''}`} id="main-nav" aria-label="Main">
          <ul ref={listRef}>
            <li
              className={`header__nav-pill ${pillReady ? 'is-ready' : ''}`}
              aria-hidden="true"
              style={
                pill
                  ? { width: pill.width, transform: `translateX(${pill.left}px)` }
                  : { opacity: 0 }
              }
            />
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <button className="header__cart" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <BagIcon />
            {count > 0 && <span className="header__cart-count">{count}</span>}
          </button>
          <button
            className="header__menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
