import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../styles/fleet.css";

const Fleet = () => {
  const navigate = useNavigate();

  const cars = [
    {
      name: "Mercedes-Benz S-Class",
      type: "Sedan",
      price: "$350/day",
      specs: ["0-100 km/h: 4.4s", "V8 Engine", "Luxury Interior"],
      img: "/cars/sclass.png",
    },
    {
      name: "Range Rover Vogue",
      type: "SUV",
      price: "$400/day",
      specs: ["4x4 Drive", "Luxury Cabin", "Twin Turbo"],
      img: "/cars/rangerover.png",
    },
    {
      name: "Porsche 911",
      type: "Sports",
      price: "$500/day",
      specs: ["0-100 km/h: 3.2s", "Flat-6 Engine", "Sport Mode"],
      img: "/cars/porsche.png",
    },
    {
      name: "Tesla Model X",
      type: "Electric",
      price: "$300/day",
      specs: ["Autopilot", "0-100 km/h: 3.8s", "Electric AWD"],
      img: "/cars/tesla.png",
    },
  ];

  const [filter, setFilter] = useState("All");
  const [selectedCar, setSelectedCar] = useState(null);

  const filteredCars =
    filter === "All" ? cars : cars.filter((car) => car.type === filter);

  // Handle filter click
  const handleFilterClick = (f) => {
    setFilter(f);

    // Navigate to a filtered fleet page (optional)
    if (f !== "All") {
      navigate(`/fleet?filter=${f.toLowerCase()}`);
    } else {
      navigate(`/fleet`);
    }
  };

  return (
    <div className="fleet-section">
      {/* FILTER BUTTONS */}
      <div className="fleet-filters">
        {["All", "Sedan", "SUV", "Sports", "Electric"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => handleFilterClick(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="fleet-grid">
        {filteredCars.map((car, i) => (
          <motion.div
            key={i}
            className="fleet-card"
            whileHover={{ scale: 1.08, rotateY: 8 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <motion.img
              src={car.img}
              alt={car.name}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            />

            <h3>{car.name}</h3>
            <p>{car.type}</p>
            <span className="price">{car.price}</span>

            <button onClick={() => setSelectedCar(car)} className="primary">
              Book Now
            </button>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      {selectedCar && (
        <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedCar.name}</h2>
            <p>{selectedCar.price}</p>

            <ul>
              {selectedCar.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

            <button className="primary">Confirm Booking</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fleet;
