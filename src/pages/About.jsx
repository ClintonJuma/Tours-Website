import React from 'react';
function About(){
    return(
        <section className="about-page d-flex flex-column">
            <div className="bg-dark text-white py-5">
                <div className="container text-center">
                    <h1 className="display-4 fw-bold">About Zabs Explorers</h1>
                    <p className="lead mx-auto" style={{maxWidth:"640px"}}>
                        Connect with the Universe
                    </p>
                </div>
            </div>

            <section className="container my-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3">Our mission</h2>
                        <p>
                            Zabs Explorers exists to connect travelers with the soul of Africa.
                            We craft immersive, ethical, and unforgettable travel experiences—showcasing Kenya’s
                             rich cultures, wild beauty, and hidden gems 
                            while empowering local communities every step of the journey.
                        </p>
                    </div>

                    <div className="col-lg-6">
                        <h2 className="fw-bold mb-3">Our Vision</h2>
                        <p>
                            To become Africa’s leading travel brand for authentic, 
                            responsible, and life-changing adventures—rooted 
                            in culture, driven by community, and inspired by nature.
                        </p>

                        <h3 className="fw-semibold mt-4">Why Choose Us?</h3>
                        <ul className="list-group list-group-flush">
                            <li className="list-group-item">🌍 <strong>Authentic local experiences</strong>—led by guides who live the culture you’re exploring</li>
                            <li className="list-group-item">🛖 <strong>Curated & customizable tours</strong>—from wildlife safaris to cultural immersions</li>
                            <li className="list-group-item">💚 <strong>Community-first travel</strong>—your trip supports local businesses and conservation</li>
                            <li className="list-group-item">📍 <strong>Off-the-beaten-path destinations</strong>—we take you beyond the tourist trail</li>
                        </ul>
                    </div>  
                </div>
            </section>

            <section className="bg-light py-5">
                <div className="container">
                    <h2 className="text-center fw-bold mb-4">Our Core Values</h2>

                    <div className="row text-center gy-4">
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-lightbulb display-6 mb-3"></i>
                                <h5 className="card-title fw-semibold">Sustainability</h5>
                                <p className="card-text">
                                Every tour respects wildlife, conserves natural resources, and supports eco‑friendly practices.
                                </p>
                            </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-people display-6 mb-3"></i>
                                <h5 className="card-title fw-semibold">Community Empowerment</h5>
                                <p className="card-text">
                                We partner with local guides and artisans, ensuring tourism directly benefits their livelihoods.
                                </p>
                            </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                            <div className="card-body">
                                <i className="bi bi-award display-6 mb-3"></i>
                                <h5 className="card-title fw-semibold">Authenticity</h5>
                                <p className="card-text">
                                We create journeys that immerse travelers in real cultures, untold stories, and local traditions.
                                </p>
                            </div>
                            </div>
                        </div>
                        </div>
                </div>
            </section>
        </section>
    );
}

export default About;