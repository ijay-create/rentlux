import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ ADD THIS
import "../styles/hero.css";
import heroVideo from "../assets/video/hero.mp4";

const Hero = () => {
  return (
    <section className="hero">
      <video autoPlay loop muted className="video">
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="overlay" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Luxury Cars, Trusted Drivers,<br />Zero Hassle.</h1>
        <p>Premium vehicles for business, leisure & events.</p>

        <div className="hero-btns">
          {/* ✅ Book Now */}
          <Link to="/fleet" className="primary">
            Book Now
          </Link>

          {/* ✅ Explore Fleet */}
          <Link to="/fleet" className="secondary">
            Explore Fleet
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
