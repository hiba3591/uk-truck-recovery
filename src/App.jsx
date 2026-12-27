
import React, { useState } from "react";
import "./App.css";
import Truck from "./Truck";
import heroTruck from "./tags/public/truck.jfif";

const WHATSAPP = "440000000000";
const PHONE = "+44 0000 000000";
const EMAIL = "info@mughalrecovery.co.uk";

const services = [
  {
    title: "Auction Collection",
    text: "We collect cars from BCA, Copart and other UK auction yards and deliver them safely.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900",
    number: "01"
  },
  {
    title: "Car Transportation",
    text: "Safe and reliable door-to-door vehicle transportation across the UK.",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900",
    number: "02"
  },
  {
    title: "Vehicle Recovery",
    text: "Professional recovery for damaged and non-running vehicles.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900",
    number: "03"
  },
  {
    title: "Mechanical Repairs",
    text: "We diagnose and repair mechanical issues to help get your vehicle back on the road.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900",
    number: "04"
  },
  {
    title: "Vehicle Bodywork",
    text: "Professional bodywork services, including dent repairs, panel repairs and vehicle damage restoration.",
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=900",
    number: "05"
  },
  {
    title: "Vehicle Repairs & Maintenance",
    text: "We assess your car's condition and provide suitable repair and maintenance support based on its needs.",
    image: "https://images.unsplash.com/photo-1632823471565-1ecdf5c5a2a4?w=900",
    number: "06"
  }
];

const steps = [
  ["01", "Send Your Details", "Share your vehicle details and collection and delivery postcodes."],
  ["02", "Receive Your Quote", "Get your transport price and collection arrangements."],
  ["03", "Safe Delivery", "We collect, secure and transport your vehicle."]
];

export default function App() {
  const [menu, setMenu] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "",
    from: "",
    to: ""
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const send = (e) => {
    e.preventDefault();

    const message = `Mughal Recovery Quote Request
Name: ${form.name}
Phone: ${form.phone}
Vehicle: ${form.vehicle}
Collection: ${form.from}
Delivery: ${form.to}`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const closeMenu = () => setMenu(false);

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="nav">

        <a href="#home" className="logo">
          MUGHAL <span>RECOVERY</span>
          <small>VEHICLE COLLECTION & TRANSPORT</small>
        </a>

        <button
          className="menu"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? "✕" : "☰"}
        </button>

        <nav className={menu ? "open" : ""}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#process" onClick={closeMenu}>How It Works</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#quote" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#quote" className="nav-btn">
          GET A QUOTE ↗
        </a>

      </header>

      {/* HERO */}
      <section
        className="hero"
        id="home"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(5,13,25,.88), rgba(5,13,25,.25)), url(${heroTruck})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >

        <div className="hero-overlay"></div>

        <div className="hero-text">

          <div className="hero-label">
            <span></span>
            UK VEHICLE COLLECTION & TRANSPORT
          </div>

          <h1>
            BOUGHT AT AUCTION?
            <br />
            WE'LL BRING IT
            <br />
            <span>HOME.</span>
          </h1>

          <p>
            Professional vehicle collection, transportation,
            recovery and repair services across the UK.
          </p>

          <div className="actions">
            <a className="btn" href="#quote">
              REQUEST A QUOTE <span>↗</span>
            </a>

            <a
              className="btn ghost"
              href={`tel:${PHONE.replace(/\s/g, "")}`}
            >
              CALL US
            </a>
          </div>

          <div className="hero-bottom">
            <span>01 / VEHICLE COLLECTION</span>
            <span>02 / SAFE TRANSPORT</span>
            <span>03 / VEHICLE REPAIRS</span>
          </div>

        </div>

        <div className="hero-side-text">
          MUGHAL RECOVERY
        </div>

      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div>
          <span className="intro-icon">✦</span>
          PROFESSIONAL SERVICE
        </div>
        <div>
          <span className="intro-icon">✦</span>
          SAFE VEHICLE HANDLING
        </div>
        <div>
          <span className="intro-icon">✦</span>
          UK-WIDE COLLECTION
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">

        <div className="section-top">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2>OUR <span>SERVICES.</span></h2>
          </div>

          <p>
            From vehicle collection and transportation
            to professional recovery, repairs and maintenance,
            we provide support for your vehicle's needs.
          </p>
        </div>

        <div className="service-container">

          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <div className="service-image">
                <img src={service.image} alt={service.title} />
                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#quote">REQUEST SERVICE ↗</a>
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="process" id="process">

        <div className="process-heading">
          <span className="eyebrow">SIMPLE & STRAIGHTFORWARD</span>
          <h2>HOW IT <span>WORKS.</span></h2>
          <p>Getting your vehicle collected, transported or repaired is easy with Mughal Recovery.</p>
        </div>

        <div className="steps">

          {steps.map(([number, title, text]) => (
            <div className="step" key={number}>
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}

        </div>

      </section>

      {/* ABOUT */}
      <section className="about" id="about">

        <div className="about-picture">
          <Truck />
          <div className="picture-label">
            MUGHAL RECOVERY
          </div>
        </div>

        <div className="about-content">

          <span className="eyebrow">ABOUT OUR COMPANY</span>

          <h2>
            MOVING VEHICLES.
            <br />
            <span>BUILDING TRUST.</span>
          </h2>

          <p>
            Mughal Recovery provides vehicle collection,
            transportation, recovery and repair services
            across the UK. We specialise in collecting
            purchased vehicles from auction locations and
            delivering them safely to their destinations.
          </p>

          <p>
            We also provide mechanical repairs, vehicle
            bodywork and maintenance support. Every vehicle
            is assessed according to its condition so that
            suitable repair solutions can be provided.
          </p>

          <div className="about-list">
            <div>✓ Professional vehicle collection</div>
            <div>✓ Safe and secure transportation</div>
            <div>✓ Mechanical and bodywork repairs</div>
            <div>✓ Vehicle maintenance support</div>
            <div>✓ Clear communication</div>
          </div>

          <a href="#quote" className="btn">
            GET IN TOUCH ↗
          </a>

        </div>

      </section>

      {/* QUOTE SECTION */}
      <section className="quote-section" id="quote">

        <div className="quote-info">

          <span className="eyebrow">LET'S GET YOUR VEHICLE MOVING</span>

          <h2>
            NEED A
            <br />
            <span>COLLECTION?</span>
          </h2>

          <p>
            Tell us about your vehicle and what service
            you need. Share your details and request a quote
            directly through WhatsApp.
          </p>

          <div className="contact-detail">
            <span>PHONE</span>
            <a href={`tel:${PHONE}`}>{PHONE}</a>
          </div>

          <div className="contact-detail">
            <span>EMAIL</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>

        </div>

        <form className="quote-form" onSubmit={send}>

          <h3>REQUEST A FREE QUOTE</h3>
          <p>Fill in your vehicle collection details.</p>

          {[
            ["name", "Your full name", "text"],
            ["phone", "Phone number", "tel"],
            ["vehicle", "Vehicle make and model", "text"],
            ["from", "Collection postcode", "text"],
            ["to", "Delivery postcode", "text"]
          ].map(([name, label, type]) => (
            <label key={name}>
              {label}
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={change}
                placeholder={label}
                required
              />
            </label>
          ))}

          <button className="btn submit-btn" type="submit">
            SEND REQUEST ON WHATSAPP ↗
          </button>

        </form>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="logo">
              MUGHAL <span>RECOVERY</span>
            </a>
            <p>
              Reliable collection. Safe delivery.
              Professional vehicle care. Your vehicle is our priority.
            </p>
          </div>

          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About Us</a>
            <a href="#quote">Contact</a>
          </div>

          <div className="footer-column">
            <h4>CONTACT</h4>
            <a href={`tel:${PHONE}`}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Mughal Recovery. All rights reserved.
        </div>

      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WA
      </a>

    </div>
  );
}
