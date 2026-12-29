import maasaimara from "../assets/maasaimara.jpg";
import mombasa from "../assets/mombasa.jpg";
import mtkenya from "../assets/mtkenya.jpg";
import kisumu from "../assets/kisumu.jpg";
import turkana from "../assets/turkana.jpg";
import caro from "../assets/caro.jpg";
import caro1 from "../assets/caro1.jpg";
import caro2 from "../assets/caro2.jpg";
function Gallery(){
  const photos=[[maasaimara,"The open plains of the Maasai Mara"],[mombasa,"Kenya's coastline"],[mtkenya,"Mount Kenya landscapes"],[kisumu,"Lake Victoria and Kisumu"],[turkana,"Northern Kenya"],[caro,"Travel moments"],[caro1,"Wildlife and nature"],[caro2,"Discover somewhere new"]];
  return <section><header className="page-hero"><div className="container"><span className="eyebrow">A glimpse of Kenya</span><h1>Scenes worth remembering</h1><p>A visual collection of landscapes and experiences that make exploring Kenya special.</p></div></header>
    <section className="container section-pad"><div className="row g-4 gallery-grid">{photos.map(([src,caption])=><div className="col-sm-6 col-lg-4" key={src}><figure className="mb-0"><img src={src} alt={caption} loading="lazy"/><figcaption className="small text-secondary mt-2">{caption}</figcaption></figure></div>)}</div></section>
  </section>;
}
export default Gallery;
