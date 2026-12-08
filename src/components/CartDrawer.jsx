import { useEffect } from 'react';
import { Link } from 'react-router';
import { formatPrice, SITE } from '../config/site';
import { useCart } from '../context/CartContext';
import PerfumeBottle from './PerfumeBottle';
import { CloseIcon } from './Icons';
import './CartDrawer.css';

export default function CartDrawer() {
  const { items, subtotal, isOpen, closeCart, updateQuantity, removeItem } = useCart();

  // Lock page scroll and allow Esc to close while the drawer is open.
  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen);
    if (!isOpen) return undefined;

    const onKeyDown = (event) => event.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  const amountToFreeShipping = SITE.freeShippingAbove - subtotal;

  return (
    <div className={`cart ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div className="cart__backdrop" onClick={closeCart} />

      <aside className="cart__panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header className="cart__header">
          <h2>Your cart</h2>
          <button className="icon-btn" onClick={closeCart} aria-label="Close cart">
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart__empty">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="btn btn--dark" onClick={closeCart}>
              Explore the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart__items">
              {items.map((item) => (
                <li key={item.key} className="cart__item">
                  <div className={`cart__thumb tint-${item.bottle.tint}`}>
                    <PerfumeBottle {...item.bottle} />
                  </div>
                  <div className="cart__info">
                    <Link to={`/shop/${item.slug}`} onClick={closeCart} className="cart__name">
                      {item.name}
                    </Link>
                    <span className="cart__meta">{item.ml} ml</span>
                    <div className="cart__qty">
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart__price">
                    <span>{formatPrice(item.price * item.quantity)}</span>
                    <button onClick={() => removeItem(item.key)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart__footer">
              <p className="cart__shipping">
                {amountToFreeShipping > 0
                  ? `Add ${formatPrice(amountToFreeShipping)} more for free shipping.`
                  : 'You have unlocked free shipping.'}
              </p>
              <div className="cart__subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              {/* Checkout will be connected once the Node.js backend is ready. */}
              <button className="btn btn--burgundy btn--block" disabled title="Checkout is coming soon">
                Checkout — coming soon
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
