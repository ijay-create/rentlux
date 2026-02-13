import { Link } from "react-router-dom"; // ✅ Import Link
import "../styles/cta.css";

const CTA = () => {
  return (
    <section className="cta">
      <h2>Ready to Hit the Road?</h2>
      <p>Book your car today and enjoy the ride with Rentlux!</p>

      {/* ✅ Book Now navigates to Fleet */}
      <Link to="/fleet" className="cta-btn">
        Book Now
      </Link>
    </section>
  );
};

export default CTA;
