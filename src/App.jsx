import { Routes, Route, NavLink } from "react-router-dom";
import Home from './pages/Home';
import Explore from './pages/Explore';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import logo from './assets/logo.png';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-orange">
        <div className="container-fluid px-4">
           <NavLink
              className="navbar-brand fw-bold d-flex align-items-center"
              to="/"
            >
              <img
                src={logo}
                alt="Zabs Explorers logo"
                width="100"
                height="100"
                className="me-2"
              />
              Zabs Explorers
            </NavLink>
      
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto nav-pills">
              <li className="nav-item">
                <NavLink to="/" className="nav-link" end>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/explore" className="nav-link">Explore</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">About us</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>


      <main className="container my-5 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore/>} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="bg-light text-center py-3">
        <p className="mb-0">&copy; 2025 ZABS EXPLORERS. Explore with us .</p>
      </footer>

    </div>
  );
}

export default App;
