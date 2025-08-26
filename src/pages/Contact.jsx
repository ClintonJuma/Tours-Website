
import React from "react";

function Contact() {
  return (
    <section className="contact-page d-flex flex-column">

      <div className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Contact Us</h1>
          <p className="lead mx-auto" style={{ maxWidth: "600px" }}>
            Have a question? We’re here to help.
          </p>
        </div>
      </div>

      <section className="container my-5 flex-grow-1">
        <div className="row g-5">
          <aside className="col-lg-5">
            <h2 className="fw-bold mb-4">Reach Out</h2>
            <ul className="list-unstyled">
              <li className="mb-3">
                <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                6ᵗʰ Floor, 680 Building, Nairobi 00100, Kenya
              </li>
              <li className="mb-3">
                <i className="bi bi-telephone-fill text-primary me-2"></i>
                +254 794 063 568
              </li>
              <li className="mb-3">
                <i className="bi bi-envelope-fill text-primary me-2"></i>
                support@zabsexplorers.kenya
              </li>
            </ul>

            <h3 className="fw-semibold mt-4">Office Hours</h3>
            <p className="mb-1">Mon – Fri · 09:00 – 17:00 (EAT)</p>
            <p>Sat – Sun · Closed</p>

            <h3 className="fw-semibold mt-4">Follow Us</h3>
            <div className="d-flex gap-2">
              <a className="btn btn-outline-primary btn-sm" href="#">
                <i className="bi bi-facebook"></i>
              </a>
              <a className="btn btn-outline-primary btn-sm" href="#">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a className="btn btn-outline-primary btn-sm" href="#">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </aside>

          <div className="col-lg-7">
            <h2 className="fw-bold mb-4">Send a Message</h2>

            <form className="row g-3">
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Your name"
                    required
                  />
                  <label htmlFor="name">Name</label>
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="name@example.com"
                    required
                  />
                  <label htmlFor="email">Email</label>
                </div>
              </div>

              <div className="col-12">
                <div className="form-floating">
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    placeholder="Subject"
                  />
                  <label htmlFor="subject">Subject</label>
                </div>
              </div>

              <div className="col-12">
                <div className="form-floating">
                  <textarea
                    className="form-control"
                    id="message"
                    placeholder="Leave a message here"
                    style={{ height: "180px" }}
                    required
                  ></textarea>
                  <label htmlFor="message">Message</label>
                </div>
              </div>

              <div className="col-12 text-end">
                <button className="btn btn-primary btn-lg" type="submit">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <section className="container-fluid px-0">
        <iframe
          title="Zabs Explorers Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d35983.2293555118!2d36.858383659033215!3d-1.227299100966626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3fc955678a67%3A0x2c30e07746ac972a!2sTRM%20-%20Thika%20Road%20Mall!5e1!3m2!1sen!2ske!4v1751613483675!5m2!1sen!2ske"
          className="w-100 border-0"
          height="350"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </section>
  );
}

export default Contact;
