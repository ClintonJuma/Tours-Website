import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import maasaimara from "../assets/maasaimara.jpg";
import mombasa from "../assets/mombasa.jpg";
import mtkenya from "../assets/mtkenya.jpg";
import kisumu from "../assets/kisumu.jpg";

const images = { maasaimara, mombasa, mtkenya, kisumu };
function Home() {
  const [tours, setTours] = useState([]);
  useEffect(() => {
    fetch("/api/tours").then(r => r.ok ? r.json() : Promise.reject()).then(d => setTours((d.tours || []).slice(0,3))).catch(() => setTours([]));
  }, []);
  return (
    <>
      <section className="hero">
        <div className="container py-5">
          <p className="hero-kicker">Discover Kenya with intention</p>
          <h1>Go beyond the usual. Find your kind of adventure.</h1>
          <p>From open savannahs and mountain trails to coastal heritage and vibrant city life, discover experiences that make Kenya unforgettable.</p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link to="/explore" className="btn btn-brand btn-lg">Explore experiences <span aria-hidden="true">↗</span></Link>
            <Link to="/about" className="btn btn-outline-light btn-lg">Our story</Link>
          </div>
          <div className="hero-note">Wildlife • Culture • Coast • Adventure</div>
        </div>
      </section>
      <section className="intro-strip">
        <div className="container row g-0 mx-auto">
          <div className="col-md-4 intro-item"><strong>Made for discovery</strong><span>Explore the places that stay with you.</span></div>
          <div className="col-md-4 intro-item"><strong>Local perspective</strong><span>See Kenya through its landscapes and stories.</span></div>
          <div className="col-md-4 intro-item"><strong>Your journey, your pace</strong><span>Send an enquiry and start shaping your trip.</span></div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">A few ways to explore</span><h2>Find an experience worth remembering</h2><p>Browse a selection of travel ideas across Kenya. Each itinerary can be discussed and tailored to your plans.</p></div>
          <div className="row g-4">
            {(tours.length ? tours : [
              {id:"mara",title:"Maasai Mara Safari",category:"Wildlife",region:"Maasai Mara",duration_days:3,price_kes:45000,image_key:"maasaimara",description:"Experience the open plains and remarkable wildlife of the Mara."},
              {id:"coast",title:"Coastal Culture Retreat",category:"Cultural",region:"Kenya Coast",duration_days:4,price_kes:38000,image_key:"mombasa",description:"Discover Swahili heritage, coastal history and the Indian Ocean."},
              {id:"mountain",title:"Mount Kenya Trek",category:"Adventure",region:"Mount Kenya",duration_days:5,price_kes:52000,image_key:"mtkenya",description:"Explore mountain trails and dramatic alpine landscapes."}
            ]).map(tour => (
              <div className="col-md-6 col-lg-4" key={tour.id}>
                <article className="tour-card">
                  <img src={images[tour.image_key] || kisumu} alt={tour.title} loading="lazy" />
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3"><span className="pill">{tour.category}</span><span className="small text-secondary">{tour.duration_days} days</span></div>
                    <h3>{tour.title}</h3><p className="text-secondary small">{tour.region}</p>
                    <p className="text-secondary">{tour.description}</p>
                    <div className="d-flex justify-content-between align-items-center mt-4"><span className="tour-price">From KES {Number(tour.price_kes).toLocaleString("en-KE")}</span><Link to={`/contact?tour=${encodeURIComponent(tour.slug || "")}`} className="btn btn-outline-brand btn-sm">Enquire</Link></div>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="text-center mt-5"><Link to="/explore" className="btn btn-outline-brand">View all experiences ↗</Link></div>
          <p className="text-center text-secondary small mt-3 mb-0">Sample itineraries and indicative prices are shown for demonstration. Availability and final pricing require confirmation.</p>
        </div>
      </section>
      <section className="section-pad" style={{background:"#f0f1eb"}}>
        <div className="container row align-items-center g-5 mx-auto">
          <div className="col-lg-6"><img src={mombasa} alt="Kenyan coast" className="rounded-4 w-100" style={{height:360,objectFit:"cover"}} loading="lazy" /></div>
          <div className="col-lg-6"><span className="eyebrow">Start with a conversation</span><h2 className="display-5 mt-2" style={{fontFamily:"Playfair Display"}}>Your next story starts here.</h2><p className="text-secondary lh-lg">Tell us where you would like to go, when you hope to travel and what you would love to experience. Send an enquiry and use it as a starting point for planning.</p><Link to="/contact" className="btn btn-brand">Plan your journey ↗</Link></div>
        </div>
      </section>
    </>
  );
}
export default Home;
