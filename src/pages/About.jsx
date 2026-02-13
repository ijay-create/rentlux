import { motion } from "framer-motion";
import "../styles/about.css";

const About = () => {
  const values = [
    { title: "Reliability", desc: "Always on time and professional, ensuring your journey is smooth." },
    { title: "Luxury", desc: "Premium vehicles and comfort for all occasions." },
    { title: "Trust", desc: "Trusted drivers and secure booking process for peace of mind." },
  ];

  const team = [
    { name: "Jane Doe", role: "Founder & CEO", img: "/team/jane.png" },
    { name: "John Smith", role: "Head of Operations", img: "/team/john.png" },
    { name: "Emily Brown", role: "Customer Relations", img: "/team/emily.png" },
  ];

  return (
    <section className="about">
      {/* Hero Section */}
      <motion.div
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1>About Rentlux</h1>
        <p>
          At Rentlux, we provide premium luxury car rentals with trusted drivers and exceptional service.
        </p>
        <img src="/about/group-hero.jpg" alt="Rentlux Team & Fleet" />
      </motion.div>

      {/* Mission Section with Image */}
      <motion.div
        className="about-mission"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="mission-text">
          <h2>Our Mission</h2>
          <p>
            To offer seamless, luxurious transportation experiences worldwide, tailored to our clients’ needs.
          </p>
        </div>
        <div className="mission-image">
          <img src="/about/group-mission.jpg" alt="Our Mission Team" />
        </div>
      </motion.div>

      {/* Values Section */}
      <motion.div className="about-values" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2>Our Values</h2>
        <div className="values-grid">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="value-card"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Team Section with Group Image */}
      <motion.div className="about-team" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <h2>Meet Our Team</h2>
        <img className="team-group-image" src="/team/group-team.jpg" alt="Our Team" />
        <div className="team-grid">
          {team.map((t, i) => (
            <motion.div
              key={i}
              className="team-card"
              whileHover={{ scale: 1.06, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img src={t.img} alt={t.name} />
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;