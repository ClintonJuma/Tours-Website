
import React, { useState } from "react";
import { Link } from "react-router-dom";
import maasaimara from "../assets/maasaimara.jpg"
import kisumu from "../assets/kisumu.jpg"
import mombasa from "../assets/mombasa.jpg"
import mtkenya from "../assets/mtkenya.jpg"
import techhub from "../assets/techhub.jpg"
import turkana from "../assets/turkana.jpg"

function Explore() {

  const toursData = [
    {
      id: 1,
      title: "Maasai Mara Safari",
      category: "Wildlife",
      duration: "3 Days",
      price: "KES 45,000",
      description:
        "Witness the Great Migration, spot the Big Five, and enjoy sunrise game drives.",
      img:maasaimara
    },
    {
      id: 2,
      title: "Nairobi Tech‑Hub Tour",
      category: "City",
      duration: "1 Day",
      price: "KES 7,500",
      description:
        "Explore iHub, Gearbox, and leading Kenyan startups with insider talks.",
      img: techhub
    },
    {
      id: 3,
      title: "Coastal Culture Retreat",
      category: "Cultural",
      duration: "4 Days",
      price: "KES 38,000",
      description:
        "Dive into Swahili heritage in Lamu—dhow sailing, spice tours, and historic sites.",
      img: mombasa
    },
    {
      id: 4,
      title: "Mount Kenya Trek",
      category: "Wildlife",
      duration: "5 Days",
      price: "KES 52,000",
      description:
        "A guided ascent to Point Lenana with breathtaking alpine scenery.",
      img: mtkenya
    },
    {
      id: 5,
      title: "Kisumu Lakeside Excursion",
      category: "City",
      duration: "2 Days",
      price: "KES 15,000",
      description:
        "Boat ride on Lake Victoria, Impala Sanctuary, and fish‑market experience.",
      img: kisumu
    },
    {
      id: 6,
      title: "Turkana Cultural Festival",
      category: "Cultural",
      duration: "3 Days",
      price: "KES 42,000",
      description:
        "Celebrate the vibrant traditions of Northern Kenya’s communities.",
      img: turkana
    }
  ];

  const categories = ["All", "Wildlife", "City", "Cultural"];
  const [activeCat, setActiveCat] = useState("All");

  const filteredTours =
    activeCat === "All"
      ? toursData
      : toursData.filter((t) => t.category === activeCat);


  return (
    <section className="tours-page d-flex flex-column">

      <div className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Explore Our Tours</h1>
          <p className="lead mx-auto" style={{ maxWidth: "640px" }}>
            Browse sample experiences across Kenya, from wildlife destinations to coastal and cultural attractions.
          </p>
        </div>
      </div>

      <section className="container my-5">
        <div className="alert alert-info" role="note">Sample tour descriptions, durations and prices are illustrative portfolio content, not confirmed offers or availability.</div>
        <div className="d-flex justify-content-center mb-4">
          <div className="btn-group">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn btn-outline-primary ${
                  activeCat === cat ? "active" : ""
                }`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filteredTours.map((tour) => (
            <div key={tour.id} className="col-sm-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={tour.img}
                  className="card-img-top"
                  alt={tour.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{tour.title}</h5>
                  <p className="card-text small text-muted mb-2">
                    {tour.duration} • {tour.category}
                  </p>
                  <p className="card-text flex-grow-1">{tour.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="fw-bold">{tour.price}</span>
                    <Link to="/contact" className="btn btn-primary btn-sm">
                      View enquiry page
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Need a Custom Experience?</h2>
          <p className="mb-4">
            Tell us your dream itinerary and we’ll craft a private tour just for
            you.
          </p>
          <Link to="/contact" className="btn btn-outline-light btn-lg">
            Get in Touch
          </Link>
        </div>
      </section>
    </section>
  );
}

export default  Explore;
