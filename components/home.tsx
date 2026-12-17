"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Bike, CalendarDays, Camera, Check, Clock3, MapPin, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { BookingSelector } from "./booking-selector";
import { Reveal } from "./reveal";

const bookingUrl = "https://wa.me/6580256425?text=Hi%20Quickgear!%20I'd%20like%20to%20book%20a%20bike%20service.";

const services = [
  { number: "01", title: "Basic Tune-Up & Minor Repairs", price: "From $10", description: "Tube & tyre replacement, gear indexing/tuning, brake adjustment, and quick safety checks." },
  { number: "02", title: "Doorstep Pick-Up & Delivery", price: "$38", suffix: "flat rate", description: "Convenient islandwide two-way bike collection & return every Mon, Wed & Fri.", featured: true },
  { number: "03", title: "Standard / Level 2 Servicing", price: "$68–$80", description: "Drivetrain degreasing, chain & cassette cleaning, full brake & gear tuning, plus exterior bike wash." },
  { number: "04", title: "Full Servicing Package", price: "$99", suffix: "U.P. $150", description: "Complete bike overhaul, deep clean & wash, full lubrication, bearing check, and comprehensive safety inspection.", popular: true },
  { number: "05", title: "Upgrades & Bike Sales", price: "From $25+", description: "Shimano groupset upgrades, tubeless sealant setup, and new/refurbished bikes (Road, MTB, Foldie, E-Bike). Free bottle cage/bell on Telok Blangah self-collection." },
];

const reviews = [
  { quote: "Really affordable and honest. They explained what needed fixing before starting and got my bike shifting smoothly again.", name: "Road cyclist", source: "Google review" },
  { quote: "The full wash made such a difference. Bike came back clean, tuned and ready for the weekend. Great workmanship.", name: "MTB rider", source: "Carousell review" },
  { quote: "Doorstep collection was super convenient. Picked up and returned on schedule, without me having to cross the island.", name: "Foldie owner", source: "Google review" },
];

function Brand({ inverse = false, imageOnly = false }: { inverse?: boolean; imageOnly?: boolean }) {
  return <Link href="/" className={`brand${inverse ? " brand-inverse" : ""}`} aria-label="Quickgear Bicycle Services home">
    {imageOnly
      ? <Image src="/images/logo.png" alt="Quickgear Bicycle Services" width={56} height={56} priority className="brand-image" />
      : <span className="brand-copy"><strong>quickgear</strong><small>BICYCLE SERVICES</small></span>}
  </Link>;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const next = window.scrollY > 36;
        setScrolled((current) => current === next ? current : next);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return <header
    className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
    style={scrolled ? { backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" } : undefined}
  >
    <div className="container header-row">
      <Brand imageOnly />
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="/#services">Services</a><a href="/#why-us">Why Quickgear</a><a href="/#reviews">Reviews</a><a href="/#location">Location</a>
      </nav>
      <div className="header-actions">
        <a href={bookingUrl} className="button primary header-cta" target="_blank" rel="noreferrer">Book a service <ArrowRight size={16} /></a>
        <button ref={menuButton} type="button" className={`mobile-menu-toggle${menuOpen ? " active" : ""}`} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span className="burger-icon" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {menuOpen && <motion.nav
          id="mobile-navigation"
          key="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="/#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="/#why-us" onClick={() => setMenuOpen(false)}>Why Quickgear</a>
          <a href="/#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="/#location" onClick={() => setMenuOpen(false)}>Location</a>
          <a href={bookingUrl} className="button primary mobile-booking-cta" target="_blank" rel="noreferrer">Book a service <ArrowRight size={16} /></a>
        </motion.nav>}
      </AnimatePresence>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer" id="location">
    <div className="container footer-main">
      <div className="footer-brand"><Brand inverse /><p>Good bikes deserve good care.<br />Local mechanics, honest advice, ready-to-ride results.</p>
        <a href="https://instagram.com/quickgearsg" target="_blank" rel="noreferrer" className="social-link"><Camera size={17} /> @quickgearsg</a>
        <a href="https://www.carousell.sg/u/quickgear" target="_blank" rel="noreferrer" className="social-link">Carousell <ArrowRight size={15} /></a>
      </div>
      <div className="footer-info"><h2>Visit & collect</h2><p><MapPin size={17} /> Telok Blangah, Singapore</p><p><CalendarDays size={17} /> Islandwide doorstep service<br /><span>Every Monday, Wednesday & Friday · $38 flat</span></p><p><Clock3 size={17} /> Walk-ins / meet-ups by appointment<br /><span>Fast ~1.5-hour turnaround</span></p></div>
      <div className="footer-book"><span className="eyebrow">NEED A HAND?</span><h2>Let’s get you<br />back on the road.</h2><a href={bookingUrl} target="_blank" rel="noreferrer" className="button primary">Book via WhatsApp <MessageCircle size={17} /></a></div>
    </div>
    <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} Quickgear Bicycle Services</span><span>Telok Blangah · Singapore</span></div></div>
  </footer>;
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  return <Reveal className={`service-card${service.popular ? " service-popular" : ""}${service.featured ? " service-delivery" : ""}`}>
    {service.popular && <span className="popular-label">MOST POPULAR · PROMO</span>}
    <div className="service-card-top"><span className="service-number">{service.number}</span></div>
    <h3>{service.title}</h3>
    <p className="service-description">{service.description}</p>
    <div className="service-price"><strong>{service.price}</strong><span> SGD {service.suffix && `· ${service.suffix}`}</span></div>
    <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Ask about this service <ArrowRight size={16} /></a>
  </Reveal>;
}

export default function Home() {
  return <>
    <div id="top" className="hero-shell">
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <Image src="/images/workshop-hero.jpg" alt="Bicycle mechanic working on a bike in a neighborhood workshop" fill priority sizes="100vw" className="hero-photo" />
          <div className="hero-shade" />
          <div className="container hero-content">
            <Reveal className="hero-copy">
              <h1 id="hero-title">Affordable &amp; Reliable Bicycle Servicing in <em>Singapore</em></h1>
              <p className="hero-subtitle">From quick flat-tire fixes to full overhauls—visit our Telok Blangah workshop or book our $38 islandwide doorstep pick-up &amp; return (Mon, Wed, Fri).</p>
              <div className="hero-actions"><a className="button primary button-large" href={bookingUrl} target="_blank" rel="noreferrer">Book via WhatsApp <MessageCircle size={19} /></a><a className="button outline button-large" href="#services">View Servicing Packages <ArrowDown size={17} /></a></div>
              <div className="hero-location"><MapPin size={17} /><span>Telok Blangah, Singapore</span><i /><span>Islandwide doorstep pick-up &amp; delivery</span></div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>

    <section id="services" className="services-section section-pad" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-heading"><div><span className="eyebrow">STRAIGHTFORWARD BIKE CARE</span><h2 id="services-title">Service that keeps<br />you <em>moving.</em></h2></div><p>Clear pricing, careful work and no unnecessary upsells. Tell us what your bike needs and we’ll help you find the right service.</p></Reveal>
        <div className="services-grid">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
        <div className="service-note"><Check size={16} /><span>Need a specific repair? Message us first for an upfront quote before booking.</span><a href={bookingUrl} target="_blank" rel="noreferrer">Get a quote <ArrowRight size={15} /></a></div>
      </div>
    </section>

    <section id="why-us" className="why-section">
      <div className="container why-layout">
        <div className="why-photo-wrap"><Image src="/images/workshop-service.jpg" alt="Mechanic carefully servicing a bicycle in a workshop" fill sizes="(max-width: 760px) 100vw, 48vw" className="why-photo" /><div className="photo-stamp"><strong>5.0</strong><span>★★★★★</span><small>27+ reviews</small></div></div>
        <Reveal className="why-copy"><span className="eyebrow">YOUR LOCAL BIKE PEOPLE</span><h2 id="why-title">Good work.<br /><em>No guesswork.</em></h2><p className="why-intro">We’re a local Telok Blangah workshop trusted by Singapore cyclists for honest advice, thorough workmanship and a fast turnaround.</p>
          <ul className="usp-list"><li><span><Bike size={20} /></span><div><h3>All bike types welcome</h3><p>Road, mountain (MTB), foldable (Foldie), hybrid and e-bikes.</p></div></li><li><span><Check size={20} /></span><div><h3>Transparent upfront pricing</h3><p>No hidden charges—know exact repair rates before you book.</p></div></li><li><span><Wrench size={20} /></span><div><h3>Trusted local mechanics</h3><p>Praised by SG cyclists for honest advice and thorough workmanship—shoutout to mechanic Matha—and fast turnaround.</p></div></li></ul>
          <a className="text-link" href="#booking">Find the right service <ArrowRight size={16} /></a>
        </Reveal>
      </div>
    </section>

    <section className="pickup-strip" aria-label="Doorstep pick-up and delivery service"><div className="container pickup-inner"><div className="pickup-icon"><Bike size={24} /></div><div><span className="eyebrow">WE COME TO YOU</span><h2>Busy week? We’ll pick it up.</h2><p>Islandwide doorstep pick-up &amp; return · Every Monday, Wednesday &amp; Friday</p></div><strong className="pickup-price">$38 <small>flat rate</small></strong><a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Arrange collection <ArrowRight size={16} /></a></div></section>

    <section id="reviews" className="reviews-section section-pad" aria-labelledby="reviews-title"><div className="container">
      <Reveal className="reviews-heading"><div><span className="eyebrow">KIND WORDS FROM THE COMMUNITY</span><h2 id="reviews-title">Trusted by riders<br />across <em>Singapore.</em></h2></div><div className="reviews-score"><strong>5.0</strong><span>★★★★★</span><small>Google &amp; Carousell · 27+ reviews</small></div></Reveal>
      <div className="reviews-grid">{reviews.map((review) => <Reveal key={review.name} className="review-card"><div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><p>“{review.quote}”</p><div className="review-author"><span className="review-avatar"><Bike size={17} /></span><div><strong>{review.name}</strong><small>{review.source}</small></div><Check size={16} className="review-verified" aria-label="Verified review" /></div></Reveal>)}</div>
      <div className="reviews-cta"><span>Ready to ride with confidence?</span><a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Talk to our team <ArrowRight size={16} /></a></div>
    </div></section>

    <section id="booking" className="booking-section"><div className="container booking-layout"><div className="booking-copy"><span className="eyebrow">BOOK IN A FEW TAPS</span><h2>Let’s get your<br />bike <em>sorted.</em></h2><p>Choose your bike, the service you need and how you’d like to meet. We’ll open WhatsApp with your booking details ready to send.</p><div className="booking-assurance"><Check size={16} />No payment needed to enquire</div></div><BookingSelector /></div></section>
    <Footer />
  </>;
}
