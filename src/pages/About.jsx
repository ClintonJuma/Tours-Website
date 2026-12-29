import { Link } from "react-router-dom";
import maasaimara from "../assets/maasaimara.jpg";
function About(){
  return <section>
    <header className="page-hero"><div className="container"><span className="eyebrow">The spirit of exploration</span><h1>About Zabs Explorers</h1><p>We believe the best journeys are about more than the places you visit. They are about the people, landscapes and stories you encounter along the way.</p></div></header>
    <section className="section-pad"><div className="container row align-items-center g-5 mx-auto">
      <div className="col-lg-6"><img src={maasaimara} alt="Kenyan savannah landscape" className="rounded-4 w-100" style={{height:420,objectFit:"cover"}} loading="lazy"/></div>
      <div className="col-lg-6"><span className="eyebrow">Our approach</span><h2 className="display-5 mt-2" style={{fontFamily:"Playfair Display"}}>Travel with curiosity. Leave with a story.</h2><p className="text-secondary lh-lg">Zabs Explorers is a travel concept focused on showcasing the variety of experiences found across Kenya — from wildlife and outdoor adventure to coastal heritage, culture and city discovery.</p><p className="text-secondary lh-lg">The experience catalogue on this website is a starting point. Travellers can share their interests and preferred dates through an enquiry, then discuss practical details directly with the team.</p><Link to="/explore" className="btn btn-brand mt-2">Explore experiences ↗</Link></div>
    </div></section>
    <section className="section-pad" style={{background:"#f0f1eb"}}><div className="container"><div className="section-heading"><span className="eyebrow">What guides us</span><h2>Thoughtful travel, at every step</h2><p>Our values shape the way we present journeys and think about the places we explore.</p></div><div className="row g-4">
      {[["01","Respect for place","Approach destinations with care for their natural and cultural heritage."],["02","Meaningful discovery","Make room for local stories, new perspectives and memorable experiences."],["03","Clear communication","Set realistic expectations and discuss the details before any trip is confirmed."]].map(([n,title,body])=><div className="col-md-4" key={n}><div className="about-feature"><span className="eyebrow">{n}</span><h3 className="h4 mt-3">{title}</h3><p className="text-secondary mb-0">{body}</p></div></div>)}
    </div></div></section>
  </section>;
}
export default About;
