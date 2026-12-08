import { Link } from 'react-router';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page could not be found." />
      <meta name="robots" content="noindex" />
      <header className="page-hero" style={{ minHeight: '80vh', display: 'grid', alignContent: 'center' }}>
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>This page has drifted away</h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            The page you are looking for does not exist or has moved.
          </p>
          <Link to="/shop" className="btn btn--dark">
            Back to the collection
          </Link>
        </div>
      </header>
    </>
  );
}
