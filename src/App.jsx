import { Routes, Route, NavLink, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import logo from "./assets/logo.png";

function App() {
  return (
    <div className="site-shell d-flex flex-column min-vh-100">
      <div className="topline"><div className="container d-flex justify-content-between"><span>Curated journeys across Kenya</span><span>Travel thoughtfully. Explore deeply.</span></div></div>
      <nav className="navbar navbar-expand-lg site-nav sticky-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <img src={logo} alt="Zabs Explorers" width="46" height="46" />
            <span className="brand-copy">Zabs <strong>Explorers</strong><small>KENYA • BEYOND THE ORDINARY</small></span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
          <div className="collapse navbar-collapse" id="mainNavigation">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li><NavLink to="/" end className={({isActive})=>`nav-link ${isActive?"active":""}`}>Home</NavLink></li>
              <li><NavLink to="/explore" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Explore</NavLink></li>
              <li><NavLink to="/gallery" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Gallery</NavLink></li>
              <li><NavLink to="/about" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Our story</NavLink></li>
              <li className="ms-lg-2"><Link to="/contact" className="btn btn-brand">Plan a trip <span aria-hidden="true">↗</span></Link></li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container py-5">
          <div className="row gy-4 align-items-start">
            <div className="col-lg-5">
              <div className="footer-brand">Zabs Explorers</div>
              <p className="footer-copy">Thoughtfully planned experiences that bring you closer to Kenya's landscapes, wildlife and culture.</p>
            </div>
            <div className="col-6 col-lg-2"><h2>Explore</h2><Link to="/explore">Destinations</Link><Link to="/gallery">Gallery</Link><Link to="/about">Our story</Link></div>
            <div className="col-6 col-lg-3"><h2>Start planning</h2><Link to="/contact">Send an enquiry</Link><a href="mailto:hello@zabsexplorers.com">Email the team</a></div>
          </div>
          <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2 mt-4 pt-3"><span>© {new Date().getFullYear()} Zabs Explorers</span><span>Enquiries are requests, not confirmed bookings.</span></div>
        </div>
      </footer>
    </div>
  );
}
export default App;
