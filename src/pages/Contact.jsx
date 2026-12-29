import { Link } from "react-router-dom";

function Contact() {
  return (
    <section className="contact-page">
      <div className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Contact & Enquiries</h1>
          <p className="lead mx-auto" style={{ maxWidth: "620px" }}>
            A clear next step for visitors interested in a travel experience.
          </p>
        </div>
      </div>

      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">
                <p className="text-uppercase fw-semibold text-primary mb-2">Demonstration status</p>
                <h2 className="h3 fw-bold mb-3">The enquiry workflow is not connected yet.</h2>
                <p className="mb-3">
                  This website is a frontend portfolio demonstration. It does not currently send messages,
                  confirm bookings, accept payments or connect to a live travel operator.
                </p>
                <p className="text-muted mb-4">
                  Real contact details and a secure enquiry backend must be configured before this page is used
                  to receive customer enquiries. No placeholder phone number, address or email is presented as genuine.
                </p>
                <Link to="/explore" className="btn btn-primary">Browse sample experiences</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Contact;
