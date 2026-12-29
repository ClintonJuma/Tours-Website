import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <p className="text-uppercase fw-semibold text-primary mb-2">
            Zabs Explorers
          </p>
          <h1 className="display-4 fw-bold mb-3">
            Discover Kenya, one experience at a time.
          </h1>
          <p className="lead mb-4">
            Explore sample travel experiences across Kenya, from wildlife
            destinations and mountain landscapes to coastal and cultural
            attractions.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/explore" className="btn btn-primary btn-lg">
              Explore destinations
            </Link>
            <Link to="/contact" className="btn btn-outline-secondary btn-lg">
              Contact
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="rounded-4 bg-light p-4 h-100">
            <h2 className="h4 fw-bold">Explore the website</h2>
            <ul className="mb-0">
              <li className="mb-2">Browse destination and tour cards.</li>
              <li className="mb-2">Filter experiences by category.</li>
              <li className="mb-2">View the image gallery.</li>
              <li>Find company information and contact details.</li>
            </ul>
            <p className="small text-muted mt-3 mb-0">
              Demonstration content only. Tour prices and availability are
              illustrative and are not live booking offers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
