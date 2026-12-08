import logoDark from '../assets/web/logo-dark.webp';
import logoLight from '../assets/web/logo-light.webp';
import './Logo.css';

/**
 * The Mountros signature logo.
 * variant="dark"  – black script, for light backgrounds (default)
 * variant="light" – white script, for the burgundy hero and footer
 */
export default function Logo({ variant = 'dark', className = '' }) {
  return (
    <img
      className={`logo ${className}`}
      src={variant === 'light' ? logoLight : logoDark}
      alt="Mountros"
      width="1100"
      height="304"
      decoding="async"
    />
  );
}
