import { useState } from "react";
import { Link } from "react-router-dom";
import googlePlay from "../assets/stores/google-play.png";
import appleStore from "../assets/stores/apple-store.png";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import "../styles/footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubscribe = () => {
    if (!email) return;

    setShowToast(true);
    setEmail("");

    // Hide toast after 3s
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>Rentlux</h2>
          <p>Premium car rental service worldwide.</p>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaXTwitter />
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Company</h4>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/fleet">Fleet</Link>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/contact">Help Center</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
        
        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Get exclusive deals and premium car updates.</p>

          <div className="newsletter-box">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>

        {/* App Download */}
        <div className="footer-app">
          <h4>Get the App</h4>
          <div className="app-buttons">
            <img src={googlePlay} alt="Google Play" />
            <img src={appleStore} alt="Apple Store" />
          </div>
        </div>   

      </div>

      <p className="footer-copy">© 2025 Rentlux. All rights reserved.</p>

      {/* Toast Popup */}
      {showToast && (
        <div className="toast">
          ✅ Thanks for subscribing!
        </div>
      )}
    </footer>
  );
};

export default Footer;
