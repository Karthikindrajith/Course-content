import React from "react";
import CountUp from "react-countup";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";

const stats = [
  { number: 5, suffix: "+", label: "Years Experience" },
  { number: 120, suffix: "+", label: "Projects Delivered" },
  { number: 300, suffix: "+", label: "Students Trained" },
  { number: 98, suffix: "%", label: "Client Satisfaction" },
];

const About = () => {
  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          About <span style={{ color: "#fde047" }}>Us</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Building future-ready digital solutions & industry-ready professionals
        </p>
      </section>

      {/* ===== CONTENT ===== */}
      <div style={styles.page}>
        {/* INTRO */}
        <section style={styles.section}>
          <p style={styles.text}>
            We are a technology-driven IT solutions and training company focused
            on building scalable digital products and empowering individuals
            with real-world skills.
          </p>
          <p style={styles.text}>
            Our expertise spans web development, software engineering, digital
            marketing, and professional mentoring with a strong focus on quality
            and career outcomes.
          </p>
        </section>

        {/* ===== STATS (COUNTUP) ===== */}
        <section style={styles.statsContainer}>
          {stats.map((item, i) => (
            <div key={i} style={styles.statBox}>
              <h3 style={styles.statNumber}>
                <CountUp end={item.number} duration={2.5} />
                {item.suffix}
              </h3>
              <p style={styles.statLabel}>{item.label}</p>
            </div>
          ))}
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section style={styles.section}>
          <h2 style={styles.heading}>Why Choose Us</h2>

          <div style={styles.valueGrid}>
            {[
              {
                title: "Industry Focused",
                desc: "Real-time projects, live tools, and practical exposure.",
              },
              {
                title: "Expert Mentors",
                desc: "Learn from professionals with real industry experience.",
              },
              {
                title: "Career Growth",
                desc: "Structured learning paths with placement guidance.",
              },
              {
                title: "Quality Driven",
                desc: "Clean code, scalable systems, and best practices.",
              },
            ].map((item, i) => (
              <div key={i} style={styles.valueCard}>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== MISSION / VISION ===== */}
        <section style={styles.boxContainer}>
          <div style={styles.box}>
            <h3>Our Mission</h3>
            <p>
              To deliver innovative, affordable IT solutions while shaping
              professionals ready for real-world challenges.
            </p>
          </div>

          <div style={styles.box}>
            <h3>Our Vision</h3>
            <p>
              To become a trusted global technology and training partner driven
              by excellence and innovation.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

/* ================= STYLES ================= */

const styles = {
  hero: {
    height: "70vh",
    background:
      "linear-gradient(135deg,#020617,#1e3a8a,#2563eb)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
  },

  heroTitle: {
    fontSize: "3.6rem",
    fontWeight: "900",
    marginBottom: "10px",
  },

  heroSubtitle: {
    fontSize: "1.3rem",
    opacity: 0.9,
    maxWidth: "720px",
  },

  page: {
    padding: "90px 20px",
    background: "#f8fafc",
    fontFamily: "Poppins, sans-serif",
  },

  section: {
    maxWidth: "1100px",
    margin: "0 auto 90px",
    textAlign: "center",
  },

  heading: {
    fontSize: "2.6rem",
    fontWeight: "800",
    marginBottom: "50px",
    color: "#0f172a",
  },

  text: {
    fontSize: "1.08rem",
    color: "#334155",
    lineHeight: "1.9",
    marginBottom: "20px",
  },

  statsContainer: {
    maxWidth: "1100px",
    margin: "0 auto 110px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "30px",
  },

  statBox: {
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },

  statNumber: {
    fontSize: "2.8rem",
    fontWeight: "800",
    color: "#2563eb",
  },

  statLabel: {
    marginTop: "12px",
    color: "#475569",
    fontWeight: "600",
  },

  valueGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "30px",
  },

  valueCard: {
    background: "#ffffff",
    padding: "32px",
    borderRadius: "18px",
    textAlign: "left",
    boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
  },

  boxContainer: {
    maxWidth: "1100px",
    margin: "auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
    gap: "40px",
  },

  box: {
    background:
      "linear-gradient(135deg,#2563eb,#1e40af)",
    color: "#ffffff",
    padding: "45px",
    borderRadius: "22px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
  },
};

export default About;
