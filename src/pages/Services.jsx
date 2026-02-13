import { FaCar, FaUserTie, FaCalendarCheck, FaRoad, FaPlane, FaWrench } from "react-icons/fa";
import "../styles/services.css";

const Services = () => {
  return (
    <div className="services-page">

      {/* HERO SECTION */}
      <section className="services-hero">
        <h1>Our Premium Services</h1>
        <p>Luxury mobility solutions designed for comfort, prestige, and convenience.</p>
      </section>

      {/* SERVICES GRID */}
      <section className="services-grid">

        <div className="service-card">
          <FaCar className="service-icon" />
          <h3>Luxury Car Rentals</h3>
          <p>Rent premium vehicles including SUVs, sedans, and supercars for any occasion.</p>
        </div>

        <div className="service-card">
          <FaUserTie className="service-icon" />
          <h3>Chauffeur Services</h3>
          <p>Professional drivers available for corporate trips, weddings, and VIP transport.</p>
        </div>

        <div className="service-card">
          <FaCalendarCheck className="service-icon" />
          <h3>Long-Term Leasing</h3>
          <p>Flexible long-term rental plans for businesses and individuals.</p>
        </div>

        <div className="service-card">
          <FaRoad className="service-icon" />
          <h3>Road Trip Packages</h3>
          <p>Curated road trip packages with insurance and 24/7 roadside support.</p>
        </div>

        <div className="service-card">
          <FaPlane className="service-icon" />
          <h3>Airport Transfers</h3>
          <p>Luxury pickup and drop-off services with real-time flight tracking.</p>
        </div>

        <div className="service-card">
          <FaWrench className="service-icon" />
          <h3>Vehicle Maintenance</h3>
          <p>Fully serviced vehicles with regular maintenance and safety inspections.</p>
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="services-cta">
        <h2>Ready to Ride in Luxury?</h2>
        <p>Book your premium ride today and experience elite mobility.</p>
        <button className="cta-btn">Book a Car Now</button>
      </section>

    </div>
  );
};

export default Services;