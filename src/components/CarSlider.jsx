import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import "swiper/css";
import "../styles/slider.css";

// Import car images
import rangeRover from "../assets/range-rover.jpg";
import bmwX6 from "../assets/bmw-x6.jpg";
import mercedesAMG from "../assets/mercedes-amg.jpg";

const cars = [
  { name: "Range Rover", price: "$250/day", img: rangeRover },
  { name: "BMW X6", price: "$220/day", img: bmwX6 },
  { name: "Mercedes AMG", price: "$300/day", img: mercedesAMG }
];

const CarSlider = () => {
  return (
    <section className="slider">
      <h2 className="slider-title">Cars for Every Trip</h2>

      <p>
        Discover our premium selection of vehicles for all your travel needs.<br />
        Our fleet is designed to make every trip comfortable,<br />
        convenient, and unforgettable.
      </p>

      <Swiper
        slidesPerView={1.2}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {cars.map((car, i) => (
          <SwiperSlide key={i}>
            <div className="car-card">
              <div
                className="car-img"
                style={{ backgroundImage: `url(${car.img})` }}
              />

              <h3 className="car-name">{car.name}</h3>
              <p className="car-price">{car.price}</p>

              {/* ✅ Navigate to Fleet */}
              <Link to="/fleet" className="rent-btn">
                Rent Now
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default CarSlider;
