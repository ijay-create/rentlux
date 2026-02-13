import { Link } from "react-router-dom";
import "../styles/partner.css";

const partnerBenefits = [
  {
    title: "Grow Your Business",
    desc: "Reach more customers by joining our premium fleet network.",
  },
  {
    title: "Trusted Platform",
    desc: "Our secure and reliable platform ensures smooth operations.",
  },
  {
    title: "Flexible Partnership",
    desc: "Tailor your collaboration to fit your business goals.",
  },
];

const PartnerPage = () => {
  return (
    <section className="partner-page">
      {/* Hero Section */}
      <div className="partner-hero">
        <h1>Partner With Rentlux</h1>
        <p>
          Join our network and grow your business with our premium car rental platform.
        </p>
        <Link to="/partner-form" className="cta-btn">Join Now</Link>
      </div>

      {/* Benefits Section */}
      <div className="partner-benefits">
        {partnerBenefits.map((benefit, i) => (
          <div key={i} className="benefit-card">
            <h3>{benefit.title}</h3>
            <p>{benefit.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <div className="partner-cta">
        <h2>Ready to Partner?</h2>
        <p>Contact us today to start your partnership and grow with Rentlux.</p>
        <Link to="/partner-form" className="cta-btn">Join Now</Link>
      </div>
    </section>
  );
};

export default PartnerPage;
