import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Go Home
      </Link>
    </section>
  );
}

export default NotFound;
