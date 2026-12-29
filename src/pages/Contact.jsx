import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const initial = {
  fullName: "", email: "", phone: "", tourSlug: "", preferredDate: "",
  travelers: "1", message: "", consent: false, website: "",
};

function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initial);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    fetch("/api/tours")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load tour options.");
        setTours(data.tours || []);
        const requested = searchParams.get("tour") || "";
        setForm((current) => ({ ...current, tourSlug: data.tours?.some((tour) => tour.slug === requested) ? requested : (data.tours?.[0]?.slug || "") }));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  async function submit(event) {
    event.preventDefault();
    setError("");
    setConfirmation(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, travelers: Number(form.travelers) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not submit your enquiry.");
      setConfirmation(data);
      setForm({ ...initial, tourSlug: form.tourSlug });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-page">
      <header className="bg-dark text-white py-5">
        <div className="container text-center">
          <p className="text-uppercase fw-semibold text-warning">Let's plan your journey</p>
          <h1 className="display-5 fw-bold">Tour Enquiry</h1>
          <p className="lead mx-auto" style={{ maxWidth: 640 }}>
            Share a few details and send a request to the Zabs Explorers team.
          </p>
        </div>
      </header>

      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {confirmation && <div className="alert alert-success" role="status">
              <h2 className="h5">Your enquiry has been received.</h2>
              <p>{confirmation.message}</p>
              <strong>Reference: {confirmation.bookingReference}</strong>
            </div>}
            {error && <div className="alert alert-danger" role="alert">{error}</div>}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">
                <h2 className="h3 fw-bold mb-2">Request an itinerary</h2>
                <p className="text-muted mb-4">Fields marked * are required. We will use these details only to respond to your enquiry.</p>
                {loading ? <p role="status">Loading tour options…</p> : (
                  <form onSubmit={submit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="fullName">Full name *</label>
                        <input className="form-control" id="fullName" name="fullName" autoComplete="name" maxLength="120" required value={form.fullName} onChange={update} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="email">Email address *</label>
                        <input className="form-control" id="email" name="email" type="email" autoComplete="email" maxLength="254" required value={form.email} onChange={update} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="phone">Phone / WhatsApp *</label>
                        <input className="form-control" id="phone" name="phone" type="tel" autoComplete="tel" minLength="7" maxLength="30" required value={form.phone} onChange={update} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="tourSlug">Experience *</label>
                        <select className="form-select" id="tourSlug" name="tourSlug" required value={form.tourSlug} onChange={update}>
                          {tours.map((tour) => <option key={tour.slug} value={tour.slug}>{tour.title}</option>)}
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="preferredDate">Preferred travel date</label>
                        <input className="form-control" id="preferredDate" name="preferredDate" type="date" min={new Date().toISOString().slice(0, 10)} value={form.preferredDate} onChange={update} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="travelers">Number of travellers *</label>
                        <input className="form-control" id="travelers" name="travelers" type="number" min="1" max="30" required value={form.travelers} onChange={update} />
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="message">Additional details</label>
                        <textarea className="form-control" id="message" name="message" rows="4" maxLength="2000" placeholder="Tell us about your plans, questions or any preferences." value={form.message} onChange={update} />
                      </div>
                      <div className="visually-hidden" aria-hidden="true">
                        <label htmlFor="website">Leave this field empty</label>
                        <input id="website" name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={update} />
                      </div>
                      <div className="col-12">
                        <div className="form-check">
                          <input className="form-check-input" id="consent" name="consent" type="checkbox" required checked={form.consent} onChange={update} />
                          <label className="form-check-label" htmlFor="consent">
                            I agree that Zabs Explorers may use these details to respond to this enquiry. *
                          </label>
                        </div>
                      </div>
                      <div className="col-12">
                        <button className="btn btn-primary btn-lg w-100" type="submit" disabled={submitting || !tours.length}>
                          {submitting ? "Sending enquiry…" : "Send enquiry"}
                        </button>
                      </div>
                    </div>
                  </form>
                )}
                <p className="small text-muted mt-4 mb-0">
                  Submitting this form sends an enquiry request only. It does not reserve a tour, confirm availability,
                  or collect payment. Please do not include sensitive personal or medical information.
                </p>
              </div>
            </div>
            <p className="text-center mt-4"><Link to="/explore">← Back to explore tours</Link></p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Contact;
