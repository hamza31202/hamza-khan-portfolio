export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow center">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="lead">
          The page you are looking for does not exist or has moved.
        </p>
        <a className="btn btn-primary" href="/">
          Back to home
        </a>
      </div>
    </section>
  );
}
