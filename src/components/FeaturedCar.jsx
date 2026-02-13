import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/featured.css";

// Import car images
import car1 from "../assets/mercedes.jpg";
import car2 from "../assets/toyota.jpg";
import car3 from "../assets/lexus.jpg";

const featuredCars = [
  { name: "Mercedes", img: car1 },
  { name: "Toyota", img: car2 },
  { name: "Lexus", img: car3 },
];

const FeaturedCar = () => {
  return (
    <section className="featured">
      <h2>Our Most Rented Vehicles</h2>

      <div className="cards-container">
        {featuredCars.map((car, i) => (
          <motion.div
            key={i}
            className="featured-card"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: i * 0.3, ease: "easeOut" }}
          >
            <img src={car.img} alt={car.name} className="car-img" />
            <h3>{car.name}</h3>

            {/* ✅ Book Now navigates to Fleet */}
            <Link to="/fleet" className="book-btn">
              Book Now
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCar;
