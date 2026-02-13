import { useState } from "react";
import "../styles/partnerForm.css";

const PartnerForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! We will contact you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section className="partner-form-page">
      <h1>Become a Rentlux Partner</h1>
      <p>Fill out the form below and our team will reach out to you.</p>

      <form className="partner-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Tell us about your business"
          value={formData.message}
          onChange={handleChange}
          rows="5"
        />
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </section>
  );
};

export default PartnerForm;
