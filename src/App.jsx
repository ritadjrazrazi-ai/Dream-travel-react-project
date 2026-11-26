import React, { useMemo, useState } from "react";
import {
  Plane, MapPin, Search, Menu, X, ArrowRight, ShieldCheck,
  Headphones, Star, Mail, Phone, Send, Globe2, Instagram,
  Facebook, Youtube, CalendarDays
} from "lucide-react";

const destinations = [
  {
    name: "Paris", country: "France", price: 499, duration: "5 days",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    description: "Discover romantic streets, iconic landmarks and unforgettable cafés."
  },
  {
    name: "Istanbul", country: "Turkey", price: 399, duration: "4 days",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=85",
    description: "Explore a beautiful meeting point of cultures, history and food."
  },
  {
    name: "Dubai", country: "UAE", price: 599, duration: "6 days",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
    description: "Enjoy impressive architecture, desert adventures and luxury shopping."
  },
  {
    name: "Santorini", country: "Greece", price: 549, duration: "5 days",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85",
    description: "Relax beside the blue sea and admire the famous white villages."
  }
];

function App() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);

  const filtered = useMemo(() => destinations.filter((place) =>
    `${place.name} ${place.country}`.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const submitContact = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Dream Travel home">
          <span className="brand-mark"><Plane size={29} /></span>
          <span><strong>Dream Travel</strong><small>Explore • Travel • Discover</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <button className="active" onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("destinations")}>Destinations</button>
          <button onClick={() => goTo("about")}>About</button>
          <button onClick={() => goTo("contact")}>Contact</button>
        </nav>
        <label className="search-box">
          <Search size={18} />
          <input value={query} onChange={(e) => {setQuery(e.target.value); goTo("destinations");}} placeholder="Search destination..." />
        </label>
        <button className="book-btn" onClick={() => goTo("contact")}><Send size={16} /> Book Now</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shade"></div>
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO DREAM TRAVEL</p>
            <h1>Discover the World<br /><span>with Us</span></h1>
            <p className="hero-copy">Your dream journey starts here. Explore the most beautiful destinations around the world.</p>
            <button className="primary-btn" onClick={() => goTo("destinations")}>Explore More <ArrowRight size={18} /></button>
          </div>
          <div className="flight-path"><Plane size={34} /></div>
          <div className="hero-note"><Globe2 size={17} /> Your next adventure is waiting</div>
        </section>

        <section className="section destinations-section" id="destinations">
          <div className="section-heading">
            <span></span><h2><MapPin size={22} /> Popular Destinations</h2><span></span>
          </div>
          <p className="section-subtitle">Find the perfect place for your next unforgettable trip.</p>
          <div className="destination-grid">
            {filtered.map((place) => (
              <article className="destination-card" key={place.name}>
                <div className="destination-image" style={{backgroundImage: `url("${place.image}")`}}>
                  <span className="price-tag">From ${place.price}</span>
                  <span className="location-tag"><MapPin size={14} /> {place.name}, {place.country}</span>
                </div>
                <div className="destination-info">
                  <div><h3>{place.name}, {place.country}</h3><p>{place.duration} • Guided tour</p></div>
                  <button className="round-btn" aria-label={`View ${place.name}`} onClick={() => setSelected(place)}><ArrowRight size={18} /></button>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p className="empty">No destinations found. Try another search.</p>}
        </section>

        <section className="about-section section" id="about">
          <div className="about-photo">
            <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85" alt="Beautiful tropical beach" />
            <span className="photo-sticker"><Plane size={22} /> Travel more, worry less</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow purple">WHO WE ARE</p>
            <h2>Make memories<br /><span>around the world.</span></h2>
            <p>Dream Travel helps you discover amazing places with carefully planned trips, friendly support and great value. We make every journey simple, comfortable and memorable.</p>
            <button className="primary-btn" onClick={() => goTo("contact")}>Plan your trip <ArrowRight size={18} /></button>
          </div>
          <div className="features">
            <div><span><ShieldCheck /></span><strong>Trusted Agency</strong><small>Travel with confidence</small></div>
            <div><span><Headphones /></span><strong>24/7 Support</strong><small>We are here to help</small></div>
            <div><span><Star /></span><strong>Best Prices</strong><small>Great value trips</small></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <div className="contact-icon"><Globe2 size={54} /><Plane size={25} /></div>
            <div>
              <p className="eyebrow purple">LET'S TALK</p>
              <h2>Contact Us</h2>
              <p>Have a question? Tell us about your dream trip.</p>
              <div className="contact-details">
                <span><Phone size={16} /> +213 555 12 34 56</span>
                <span><Mail size={16} /> hello@dreamtravel.com</span>
                <span><MapPin size={16} /> Algeria</span>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row">
              <input required aria-label="Your name" placeholder="Your Name" />
              <input required type="email" aria-label="Your email" placeholder="Your Email" />
            </div>
            <input placeholder="Subject (optional)" aria-label="Subject" />
            <textarea required rows="3" placeholder="Tell us where you want to go..." aria-label="Your message"></textarea>
            <button className="primary-btn" type="submit"><Send size={16} /> Send Message</button>
            {sent && <p className="success">Thank you! Your message has been prepared successfully.</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Dream Travel. All rights reserved.</span>
        <span className="socials"><a href="#contact" aria-label="Facebook"><Facebook /></a><a href="#contact" aria-label="Instagram"><Instagram /></a><a href="#contact" aria-label="YouTube"><Youtube /></a></span>
      </footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
          <img src={selected.image} alt={`${selected.name} destination`} />
          <p className="eyebrow purple">DISCOVER {selected.name.toUpperCase()}</p>
          <h2>{selected.name}, {selected.country}</h2>
          <p>{selected.description}</p>
          <div className="modal-bottom"><strong>From ${selected.price} / person</strong><button className="primary-btn" onClick={() => {setSelected(null); goTo("contact");}}>Ask for details <ArrowRight size={16} /></button></div>
        </div>
      </div>}
    </>
  );
}

export default App;