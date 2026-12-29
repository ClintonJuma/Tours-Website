import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import maasaimara from "../assets/maasaimara.jpg";
import kisumu from "../assets/kisumu.jpg";
import mombasa from "../assets/mombasa.jpg";
import mtkenya from "../assets/mtkenya.jpg";
import techhub from "../assets/techhub.jpg";
import turkana from "../assets/turkana.jpg";

const tourImages = { maasaimara, kisumu, mombasa, mtkenya, techhub, turkana };
const categories = ["All", "Wildlife", "City", "Cultural", "Adventure"];
function Explore() {
  const [tours,setTours]=useState([]); const [activeCat,setActiveCat]=useState("All");
  const [search,setSearch]=useState(""); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  async function load(){setLoading(true);setError("");try{const r=await fetch("/api/tours");const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to load experiences.");setTours(d.tours||[]);}catch(e){setError(e.message);}finally{setLoading(false);}}
  useEffect(()=>{load();},[]);
  const filtered=useMemo(()=>tours.filter(t=>(activeCat==="All"||t.category===activeCat)&&[t.title,t.region,t.description].some(v=>String(v).toLowerCase().includes(search.toLowerCase()))),[tours,activeCat,search]);
  return <section className="tours-page">
    <header className="page-hero"><div className="container"><span className="eyebrow">Choose your next chapter</span><h1>Explore Kenya</h1><p>From iconic wildlife landscapes to coastlines, highlands and culture-rich destinations, find the journey that speaks to you.</p></div></header>
    <section className="container section-pad">
      <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
        <div><h2 className="h3 mb-1">Curated experiences</h2><p className="text-secondary mb-0">Explore the catalogue and enquire about an itinerary.</p></div>
        <input className="form-control" style={{maxWidth:340}} type="search" aria-label="Search experiences" placeholder="Search destination or experience…" value={search} onChange={e=>setSearch(e.target.value)} />
      </div>
      <div className="d-flex flex-wrap gap-2 mb-4" aria-label="Filter experiences">{categories.map(cat=><button key={cat} type="button" className={`filter-chip ${activeCat===cat?"active":""}`} onClick={()=>setActiveCat(cat)}>{cat}</button>)}</div>
      {loading&&<div className="text-center py-5" role="status">Loading experiences…</div>}
      {error&&<div className="alert alert-danger" role="alert">{error} <button className="btn btn-sm btn-outline-danger ms-2" onClick={load}>Try again</button></div>}
      {!loading&&!error&&!filtered.length&&<div className="content-panel p-5 text-center"><h3 className="h5">No matching experiences</h3><p className="text-secondary mb-0">Try another keyword or category.</p></div>}
      <div className="row g-4">{filtered.map(t=><div key={t.id} className="col-sm-6 col-lg-4"><article className="tour-card">
        <img src={tourImages[t.image_key]||maasaimara} alt={t.title} loading="lazy"/>
        <div className="card-body d-flex flex-column"><div className="tour-meta mb-3"><span className="pill">{t.category}</span><span>{t.duration_days} {t.duration_days===1?"day":"days"}</span></div>
          <h3>{t.title}</h3><p className="small text-secondary mb-2">{t.region}</p><p className="text-secondary flex-grow-1">{t.description}</p>
          <div className="d-flex justify-content-between align-items-center mt-3"><span className="tour-price">KES {Number(t.price_kes).toLocaleString("en-KE")}</span><Link to={`/contact?tour=${encodeURIComponent(t.slug)}`} className="btn btn-brand btn-sm">Enquire ↗</Link></div>
        </div></article></div>)}</div>
      <p className="small text-secondary mt-4">Itineraries and prices are indicative demonstration content. Your enquiry is a request for information, not a confirmed booking.</p>
    </section>
  </section>;
}
export default Explore;
