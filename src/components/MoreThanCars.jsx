import "../styles/morethancars.css";

const features = [
  { title: "24/7 Support", desc: "Always here to assist you with bookings." },
  { title: "Flexible Plans", desc: "Daily, weekly, or monthly rentals." },
  { title: "Insurance Included", desc: "Drive with peace of mind." },
  { title: "Luxury Fleet", desc: "High-end cars for every occasion." },
];

const MoreThanCars = () => {
  return (
    <section className="more-than-cars">
      <h2>More Than Just Cars</h2>
      <p>We go beyond car rentals to make your trips memorable.</p>

      <div className="features-container">
        {features.map((feature, i) => (
          <div className="feature-card" key={i}>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MoreThanCars;