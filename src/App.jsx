
import React, { useState } from "react";
import "./App.css";
import Truck from "./Truck";
import { supabase } from "./supabaseClient";

const heroTruck = "/images/truck.jfif";

const WHATSAPP = "447478628152";
const PHONE = "+447478628152";
const EMAIL = "info@mughalrecovery.co.uk";

const services = [
  {
    title: "Vehicle Recovery",
    description: "Fast and reliable vehicle recovery across the UK.",
    image: "/images/recovery.jpg",
  },
  {
    title: "Auction Collection",
    description: "We collect your auction vehicle and deliver it safely.",
    image: "/images/auction.jpg",
  },
  {
    title: "Car Transportation",
    description: "Safe and secure vehicle transportation anywhere in the UK.",
    image: "/images/transport.jpg",
  },
  {
    title: "Mechanical Repairs",
    description: "Professional mechanical repair and vehicle assistance.",
    image: "/images/mechanic.jpg",
  },
  {
    title: "Vehicle Bodywork",
    description: "Quality bodywork and vehicle repair services.",
    image: "/images/bodywork.jpg",
  },
  {
    title: "Vehicle Maintenance",
    description: "Reliable servicing and regular vehicle maintenance.",
    image: "/images/maintenance.jpg",
  },
];

const steps = [
  {
    number: "01",
    title: "Make an Enquiry",
    text: "Tell us about your vehicle and the service you need.",
  },
  {
    number: "02",
    title: "Get in Touch",
    text: "We will contact you to discuss your requirements.",
  },
  {
    number: "03",
    title: "Vehicle Collection",
    text: "We arrange collection and transportation with care.",
  },
];

function App() {
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone: "",
    service_type: "",
    vehicle_details: "",
    collection_address: "",
    delivery_address: "",
    preferred_date: "",
    preferred_time: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const { error } = await supabase
        .from("bookings")
        .insert([formData]);

      if (error) {
        console.error("Supabase error:", error);
        setStatus("Your enquiry could not be saved. Please try again.");
        setLoading(false);
        return;
      }

      const message = `
Hello Mughal Recovery,

I would like to make a service enquiry.

Name: ${formData.customer_name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service_type}
Vehicle Details: ${formData.vehicle_details}
Collection Address: ${formData.collection_address}
Delivery Address: ${formData.delivery_address}
Preferred Date: ${formData.preferred_date || "Not specified"}
Preferred Time: ${formData.preferred_time || "Not specified"}

Please contact me regarding this enquiry.
      `;

      const whatsappURL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

      setStatus("Your enquiry has been saved. Opening WhatsApp...");

      window.open(whatsappURL, "_blank");

      setFormData({
        customer_name: "",
        email: "",
        phone: "",
        service_type: "",
        vehicle_details: "",
        collection_address: "",
        delivery_address: "",
        preferred_date: "",
        preferred_time: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          MUGHAL <span>RECOVERY</span>
          <small>RECOVERY • TRANSPORT • REPAIRS</small>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#process">How It Works</a>
          <a href="#quote">Contact</a>
        </nav>

        <a href={`tel:${PHONE}`} className="nav-call">
          <span>CALL NOW</span>
          {PHONE}
        </a>
      </header>

      {/* HERO */}
      <section
        className="hero"
        id="home"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5,13,25,.94), rgba(5,13,25,.48)), url(${heroTruck})`,
        }}
      >
        <div className="hero-content">
          <span className="eyebrow">PROFESSIONAL VEHICLE SERVICES</span>

          <h1>
            YOUR VEHICLE.
            <br />
            OUR <span>RESPONSIBILITY.</span>
          </h1>

          <p>
            Reliable vehicle recovery, auction collection, transportation
            and repair services across the United Kingdom.
          </p>

          <div className="hero-buttons">
            <a href="#quote" className="btn-primary">
              REQUEST A SERVICE
            </a>

            <a href={`tel:${PHONE}`} className="btn-outline">
              CALL US NOW
            </a>
          </div>

          <div className="hero-note">
            <span className="gold-dot"></span>
            UK-WIDE VEHICLE SERVICES
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div>
          <strong>UK-WIDE</strong>
          <span>Coverage</span>
        </div>
        <div>
          <strong>RELIABLE</strong>
          <span>Vehicle Services</span>
        </div>
        <div>
          <strong>PROFESSIONAL</strong>
          <span>Service & Care</span>
        </div>
        <div>
          <strong>DIRECT</strong>
          <span>Customer Contact</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>OUR <span>SERVICES</span></h2>
          <p>
            From vehicle recovery to transportation and repairs,
            we provide dependable vehicle services across the UK.
          </p>
        </div>

        <div className="service-container">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    console.error("Image not found:", service.image);
                  }}
                />
                <span className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#quote">REQUEST SERVICE ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
       <div className="about-visual">
  <img
    src="/images/about-truck.png"
    alt="Mughal Recovery vehicle transportation truck"
  />

  <div className="about-label">
    <strong>MUGHAL RECOVERY</strong>
    <span>YOUR TRUSTED VEHICLE PARTNER</span>
  </div>
</div>

        <div className="about-content">
          <span className="eyebrow">ABOUT MUGHAL RECOVERY</span>
          <h2>DEPENDABLE SERVICE. <span>EVERY JOURNEY.</span></h2>

          <p>
            Mughal Recovery provides vehicle recovery, auction collection,
            car transportation, mechanical repairs, bodywork and maintenance
            services across the United Kingdom.
          </p>

          <p>
            We focus on reliable service, careful vehicle handling and
            straightforward communication with our customers.
          </p>

          <a href="#quote" className="btn-primary">
            GET IN TOUCH
          </a>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section" id="process">
        <div className="section-heading">
          <span className="eyebrow">SIMPLE AND STRAIGHTFORWARD</span>
          <h2>HOW IT <span>WORKS</span></h2>
          <p>Getting started with Mughal Recovery is simple.</p>
        </div>

        <div className="process-container">
          {steps.map((step) => (
            <div className="process-card" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT BANNER */}
      <section className="contact-banner">
        <div>
          <span className="eyebrow">NEED VEHICLE ASSISTANCE?</span>
          <h2>LET'S GET YOUR VEHICLE MOVING.</h2>
          <p>Contact Mughal Recovery to discuss your requirements.</p>
        </div>

        <a href={`tel:${PHONE}`} className="btn-primary">
          CALL {PHONE}
        </a>
      </section>

      {/* BOOKING FORM */}
      <section className="section quote-section" id="quote">
        <div className="quote-info">
          <span className="eyebrow">CONTACT US</span>
          <h2>REQUEST A <span>SERVICE</span></h2>

          <p>
            Complete the enquiry form with your vehicle and collection
            details. We will get in touch to discuss your request.
          </p>

          <div className="contact-detail">
            <span>PHONE</span>
            <a href={`tel:${PHONE}`}>{PHONE}</a>
          </div>

          <div className="contact-detail">
            <span>EMAIL</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>

          <div className="contact-detail">
            <span>SERVICE COVERAGE</span>
            <strong>United Kingdom</strong>
          </div>
        </div>

        <form className="quote-form" onSubmit={handleSubmit}>
          <h3>YOUR ENQUIRY DETAILS</h3>

          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="customer_name"
                placeholder="Your full name"
                value={formData.customer_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Your contact number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Service Required *</label>
              <select
                name="service_type"
                value={formData.service_type}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label>Vehicle Details *</label>
              <input
                type="text"
                name="vehicle_details"
                placeholder="Vehicle make, model and condition"
                value={formData.vehicle_details}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Collection Address *</label>
              <input
                type="text"
                name="collection_address"
                placeholder="Collection address / postcode"
                value={formData.collection_address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Delivery Address *</label>
              <input
                type="text"
                name="delivery_address"
                placeholder="Delivery address / postcode"
                value={formData.delivery_address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <input
                type="date"
                name="preferred_date"
                value={formData.preferred_date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Preferred Time</label>
              <input
                type="time"
                name="preferred_time"
                value={formData.preferred_time}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "SENDING ENQUIRY..." : "SUBMIT ENQUIRY ↗"}
          </button>

          {status && <p className="form-status">{status}</p>}

          <small className="form-note">
            Your enquiry details will be saved and WhatsApp will open
            so you can send your request directly.
          </small>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              MUGHAL <span>RECOVERY</span>
              <small>RECOVERY • TRANSPORT • REPAIRS</small>
            </a>
            <p>
              Reliable vehicle recovery, transportation and repair
              services across the United Kingdom.
            </p>
          </div>

          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#services">Our Services</a>
            <a href="#about">About Us</a>
            <a href="#quote">Contact</a>
          </div>

          <div className="footer-column">
            <h4>CONTACT</h4>
            <a href={`tel:${PHONE}`}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>United Kingdom</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Mughal Recovery. All rights reserved.</p>
          <p>Professional Vehicle Services Across the UK</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Mughal Recovery on WhatsApp"
      >
        WhatsApp
      </a>

    </div>
  );
}

export default App;
