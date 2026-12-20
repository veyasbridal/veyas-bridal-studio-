import { ArrowUpRight, Instagram, MapPin, Phone, Sparkles, Clock3, Heart } from "lucide-react";
import BookingForm from "@/components/BookingForm";

const services = [
  { category: "Skin care", items: [["Clean up + face massage + face pack", "₹399"], ["De-tan + clean up", "₹499"], ["Fruit facial + threading", "₹449"], ["Golden facial + de-tan", "₹699"], ["Hydra facial", "₹2,499"], ["De-tan + facial", "₹499"]] },
  { category: "Hair & grooming", items: [["Any haircut", "₹199"], ["Hair spa", "₹499"], ["Haircut + blow dry", "₹399"], ["Waxing", "₹199 onwards"], ["Threading", "Ask us"]] },
  { category: "Hands & feet", items: [["Pedicure", "₹399"], ["Manicure", "₹299"]] },
  { category: "Makeup & bridal", items: [["Party makeup", "₹1,499"], ["Reception makeup", "₹2,499"], ["Bridal makeup", "₹5,999 onwards"], ["Saree draping", "₹200"]] }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home"><span className="brand-mark">V</span><span>VEYAS<small>BRIDAL STUDIO</small></span></a>
        <nav><a href="#services">Services</a><a href="#about">Our studio</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
        <a className="header-book" href="#book">Book an appointment <ArrowUpRight size={15}/></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span/> BEAUTY • BRIDAL • YOU</p>
          <h1>Your beauty,<br/><em>beautifully</em> celebrated.</h1>
          <p className="hero-text">A little time for yourself. Thoughtful beauty services, special-occasion looks and bridal care — all in one welcoming studio.</p>
          <div className="hero-actions"><a className="button-dark" href="#book">Reserve your moment <ArrowUpRight size={16}/></a><a className="text-link" href="#services">Explore services</a></div>
          <div className="hero-note"><Sparkles size={17}/><span>Made for your moments, big and small.</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-image"><div className="image-label">THE VEYAS EXPERIENCE <span>01 / 04</span></div></div>
          <div className="round-stamp"><span>BEAUTY WITH</span><b>♥</b><span>PERSONALITY</span></div>
          <div className="hero-side">A SPACE TO FEEL LIKE YOU</div>
        </div>
      </section>

      <section className="intro-strip"><span>BEAUTY THAT FEELS LIKE YOU</span><span className="strip-flower">✳</span><span>YOUR MOMENT. YOUR GLOW.</span><span className="strip-flower">✳</span><span>BRIDAL & EVERYDAY CARE</span></section>

      <section className="section services-section" id="services">
        <div className="section-heading"><div><p className="eyebrow">A LITTLE SOMETHING FOR YOU</p><h2>Our <em>services</em></h2></div><p>From everyday grooming to your once-in-a-lifetime look, find the care that feels right for you.</p></div>
        <div className="service-grid">{services.map((group, i) => <article className="service-card" key={group.category}><div className="service-number">0{i+1}</div><h3>{group.category}</h3><div className="service-list">{group.items.map(([name, price]) => <div className="service-row" key={name}><span>{name}</span><b>{price}</b></div>)}</div><a href="#book" className="card-link">Book this service <ArrowUpRight size={14}/></a></article>)}</div>
        <p className="price-note">Prices are indicative. Final pricing may vary depending on hair length, product use and service requirements. Please confirm when booking.</p>
      </section>

      <section className="about-section" id="about">
        <div className="about-art"><div className="about-photo"></div><div className="about-caption">A little care goes a long way.</div></div>
        <div className="about-copy"><p className="eyebrow">WELCOME TO VEYAS</p><h2>Feel at home.<br/><em>Leave glowing.</em></h2><p>Veyas Bridal Studio is your neighbourhood space for beauty, grooming and bridal moments. Come as you are, take a breath, and let us help you feel your best.</p><div className="about-values"><div><Heart/><b>Personal care</b><span>Thoughtful service, every visit.</span></div><div><Sparkles/><b>Your special moments</b><span>Looks made to celebrate you.</span></div></div><a className="text-link" href="#contact">Come say hello <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="gallery-section section" id="gallery"><div className="section-heading"><div><p className="eyebrow">THE VEYAS MOOD</p><h2>Beauty in the <em>details</em></h2></div><p>Follow our studio and discover our latest work, offers and handmade collections.</p></div><div className="gallery-grid"><div className="gallery-tile tile-one"><span>01 — BRIDAL MOMENTS</span></div><div className="gallery-tile tile-two"><span>02 — SELF CARE</span></div><div className="gallery-tile tile-three"><span>03 — LITTLE DETAILS</span></div></div><a className="instagram-link" href="https://www.instagram.com/veyas_bridal_studio_/" target="_blank" rel="noreferrer"><Instagram size={17}/> Follow @veyas_bridal_studio_ <ArrowUpRight size={15}/></a></section>

      <section className="booking-section" id="book"><div className="booking-intro"><p className="eyebrow">YOUR TIME, YOUR WAY</p><h2>Let's make time<br/><em>for you.</em></h2><p>Choose your service and preferred time. We'll confirm your appointment by email once your booking is received.</p><div className="booking-points"><span><Clock3/> Select a convenient time</span><span><Heart/> No account needed</span><span><Sparkles/> Pay at the studio</span></div></div><BookingForm/></section>

      <footer id="contact"><div className="footer-top"><div><a className="brand footer-brand" href="#home"><span className="brand-mark">V</span><span>VEYAS<small>BRIDAL STUDIO</small></span></a><p>Beauty, bridal and a little time for you.</p></div><div className="footer-contact"><h4>VISIT OUR STUDIO</h4><p><MapPin/> 174, Badri Nagar, opposite Prabath Bus Stop,<br/>Gugai, Salem - 06, Tamil Nadu.</p><p><Phone/> <a href="tel:8428364037">8428364037</a></p><p><Instagram/> <a href="https://www.instagram.com/veyas_bridal_studio_/" target="_blank" rel="noreferrer">@veyas_bridal_studio_</a></p></div><div className="footer-hours"><h4>COME BY</h4><p>Appointment timings are flexible.<br/>Please book ahead for your preferred slot.</p><a href="#book">Book your visit <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Veyas Bridal Studio</span><span>MADE WITH CARE · SALEM, INDIA</span></div></footer>
    </main>
  );
}