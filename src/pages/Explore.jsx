import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import maasaimara from "../assets/maasaimara.jpg";
import kisumu from "../assets/kisumu.jpg";
import mombasa from "../assets/mombasa.jpg";
import mtkenya from "../assets/mtkenya.jpg";
import techhub from "../assets/techhub.jpg";
import turkana from "../assets/turkana.jpg";

const tourImages = {
  maasaimara, kisumu, mombasa, mtkenya, techhub, turkana,
};

const categories = ["All", "Wildlife", "City", "Cultural", "Adventure"];

function Explore() {
  const [tours, setTours] = useState([]);
  const [activeCat, setActiveCat] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/tours")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load tours.");
        return data.tours || [];
      })
      .then((data) => { if (active) setTours(data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredTours = useMemo(
    () => activeCat === "All" ? tours : tours.filter((tour) => tour.category === activeCat),
    [activeCat, tours]
  );

  return (
    <section className="tours-page">
      <header className="bg-dark text-white py-5">
        <div className="container text-center">
          <p className="text-uppercase fw-semibold text-warning">Find your next experience</p>
          <h1 className="display-5 fw-bold">Explore Kenya with Zabs Explorers</h1>
          <p className="lead mx-auto" style={{ maxWidth: 680 }}>
            Browse our sample itineraries and send an enquiry for the experience that interests you.
          </p>
        </div>
      </header>

      <section className="container my-5">
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4" aria-label="Filter tours">
          {categories.map((cat) => (
            <button key={cat} type="button"
              className={`btn ${activeCat === cat ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setActiveCat(cat)}>{cat}</button>
          ))}
        </div>

        {loading && <div className="text-center py-5" role="status">Loading experiences…</div>}
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {!loading && !error && filteredTours.length === 0 &&
          <div className="alert alert-info">No experiences are listed in this category yet.</div>}

        <div className="row g-4">
          {filteredTours.map((tour) => (
            <div key={tour.id} className="col-sm-6 col-lg-4">
              <article className="card h-100 shadow-sm border-0 overflow-hidden">
                <img src={tourImages[tour.image_key] || maasaimara}
                  className="card-img-top" alt={tour.title}
                  style={{ height: 220, objectFit: "cover" }} />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between gap-2 mb-2">
                    <span className="badge text-bg-light">{tour.category}</span>
                    <span className="small text-muted">{tour.duration_days} {tour.duration_days === 1 ? "day" : "days"}</span>
                  </div>
                  <h2 className="h5 fw-bold">{tour.title}</h2>
                  <p className="small text-muted mb-2">{tour.region}</p>
                  <p className="card-text flex-grow-1">{tour.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <strong>KES {Number(tour.price_kes).toLocaleString("en-KE")}</strong>
                    <Link to={`/contact?tour=${encodeURIComponent(tour.slug)}`} className="btn btn-primary btn-sm">
                      Enquire now
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
        <p className="small text-muted mt-4">
          Prices and itineraries are indicative examples pending confirmation by the tour operator.
          An enquiry is not a confirmed booking.
        </p>
      </section>
    </section>
  );
}

export default Explore;
