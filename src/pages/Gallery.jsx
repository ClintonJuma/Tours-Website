
import React from "react";
import caro from "../assets/caro.jpg";
import caro1     from "../assets/caro1.jpg";



function Gallery() {
  const highlights = [
    caro,
    caro1,
  ];
  return (
    <section className="gallery-page d-flex flex-column">

      <header className="container-fluid px-0 bg-light py-5 text-center">
        <h1 className="display-5 fw-bold">Gallery</h1>
        <p className="lead mx-auto" style={{ maxWidth: "640px" }}>
          Glimpses of our most memorable moments—wildlife encounters, cultural
          celebrations, and tech adventures.
        </p>
      </header>

      <section className="container mb-5">
        <div id="tourCarousel" className="carousel slide shadow-sm" data-bs-ride="carousel">
          <div className="carousel-indicators">
            {highlights.map((_, i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#tourCarousel"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="carousel-inner rounded">
            {highlights.map((src, i) => (
              <div key={src} className={`carousel-item ${i === 0 ? "active" : ""}`}>
                <img src={src} className="d-block w-100" alt={`Highlight ${i + 1}`} />
              </div>
            ))}
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#tourCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#tourCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>
    </section>
  );
}

export default Gallery;
