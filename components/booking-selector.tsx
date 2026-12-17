"use client";

import { useState } from "react";
import { ArrowRight, Bike, CalendarDays, MapPin, MessageCircle } from "lucide-react";

const bikeTypes = ["Road bike", "Mountain bike (MTB)", "Foldable bike (Foldie)", "Hybrid bike", "E-bike", "Other"];
const packages = ["Basic Tune-Up & Minor Repairs", "Doorstep Pick-Up & Delivery", "Standard / Level 2 Servicing", "Full Servicing Package", "Upgrades & Bike Sales", "Not sure yet — please advise"];

export function BookingSelector() {
  const [bike, setBike] = useState(bikeTypes[0]);
  const [service, setService] = useState(packages[0]);
  const [option, setOption] = useState("Telok Blangah walk-in / meet-up by appointment");
  const message = `Hi Quickgear! I'd like to book a bike service.\n\nBike type: ${bike}\nService: ${service}\nPreferred option: ${option}\n\nPlease let me know the next available appointment. Thank you!`;
  const whatsappUrl = `https://wa.me/6580256425?text=${encodeURIComponent(message)}`;

  return <div className="booking-card">
    <div className="booking-card-head"><span className="booking-step">01</span><div><h3>Tell us what you need</h3><p>We’ll take it from here.</p></div></div>
    <label htmlFor="bike-type"><span><Bike size={16} /> Bike type</span><select id="bike-type" value={bike} onChange={(event) => setBike(event.target.value)}>{bikeTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
    <label htmlFor="service-package"><span><CalendarDays size={16} /> Service package</span><select id="service-package" value={service} onChange={(event) => setService(event.target.value)}>{packages.map((item) => <option key={item}>{item}</option>)}</select></label>
    <fieldset><legend><MapPin size={16} /> Preferred option</legend><label className={`booking-choice${option.startsWith("Telok") ? " selected" : ""}`}><input type="radio" name="booking-option" value="Telok Blangah walk-in / meet-up by appointment" checked={option.startsWith("Telok")} onChange={(event) => setOption(event.target.value)} /><span><strong>Telok Blangah</strong><small>Walk-in / meet-up by appointment · ~1.5-hour turnaround</small></span></label><label className={`booking-choice${option.startsWith("Islandwide") ? " selected" : ""}`}><input type="radio" name="booking-option" value="Islandwide doorstep pick-up & return — $38 flat rate, Monday / Wednesday / Friday" checked={option.startsWith("Islandwide")} onChange={(event) => setOption(event.target.value)} /><span><strong>Islandwide doorstep · $38</strong><small>Pick-up &amp; return every Mon, Wed &amp; Fri</small></span></label></fieldset>
    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button primary button-large booking-submit">Continue to WhatsApp <MessageCircle size={18} /></a>
    <p className="booking-footnote">Your message opens in WhatsApp for you to review before sending.</p>
    <a className="booking-direct" href="https://wa.me/6580256425?text=Hi%20Quickgear!%20I'd%20like%20to%20book%20a%20bike%20service." target="_blank" rel="noreferrer">Prefer to message directly? <span>Chat with us <ArrowRight size={14} /></span></a>
  </div>;
}
