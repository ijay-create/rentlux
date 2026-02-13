import "../styles/trusted.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";
import logo6 from "../assets/logo6.png";

const Trusted = () => {
  return (
    <section className="trusted">
      <h2>Trusted by Thousands</h2>
      <p>We provide reliable car rentals trusted by customers worldwide.</p>

      <div className="trusted-logos">
        <img src={logo1} alt="Logo 1" />
        <img src={logo2} alt="Logo 2" />
        <img src={logo3} alt="Logo 3" />
        <img src={logo4} alt="Logo 4" />
        <img src={logo5} alt="Logo 5" />
        <img src={logo6} alt="Logo 6" />
      </div>
    </section>
  );
};

export default Trusted;