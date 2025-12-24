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
      <section className="relative py-28 text-center bg-gradient-to-br from-slate-900 via-indigo-700 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          About <span className="text-yellow-300"> Us</span>
        </h1>
        <p className="relative mt-6 text-lg md:text-xl max-w-2xl mx-auto opacity-90">
          Building Powerful Digital Solutions That Shape the Future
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

        {/* ===== STATS ===== */}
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
        <h2 className="text-4xl md:text-5xl font-extrabold mb-10">
          Why Choose<span className="text-yellow-300"> Us</span>
        </h2>
          <div style={styles.valueGrid}>
            {[
              {
                title: "Industry Focused",
                desc: "Hands-on real-time projects using modern tools.",
              },
              {
                title: "Expert Mentors",
                desc: "Learn directly from experienced industry professionals.",
              },
              {
                title: "Career Growth",
                desc: "Guided learning with placement & career support.",
              },
              {
                title: "Quality Driven",
                desc: "Clean, scalable code following best practices.",
              },
            ].map((item, i) => (
              <div key={i} style={styles.valueCard}>
                <h4 style={styles.valueTitle}>{item.title}</h4>
                <p style={styles.valueDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== MISSION / VISION ===== */}
        <section style={styles.boxContainer}>
          <div style={styles.box}>
            <h3 style={styles.boxTitle}>Our Mission</h3>
            <p>
              To deliver innovative, affordable IT solutions while shaping
              professionals ready for real-world challenges.
            </p>
          </div>

          <div style={styles.boxAlt}>
            <h3 style={styles.boxTitle}>Our Vision</h3>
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
  page: {
    padding: "90px 20px",
    background: "linear-gradient(180deg,#f8fafc,#eef2ff)",
    fontFamily: "Poppins, sans-serif",
  },

  section: {
    maxWidth: "1100px",
    margin: "0 auto 90px",
    textAlign: "center",
  },

  text: {
    fontSize: "1.1rem",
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
    background: "rgba(255,255,255,0.95)",
    padding: "42px",
    borderRadius: "22px",
    textAlign: "center",
    boxShadow: "0 25px 50px rgba(0,0,0,0.08)",
    transition: "transform 0.3s ease",
  },

  statNumber: {
    fontSize: "3rem",
    fontWeight: "800",
    background: "linear-gradient(135deg,#2563eb,#1e40af)",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },

  statLabel: {
    marginTop: "14px",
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
    padding: "36px",
    borderRadius: "20px",
    boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },

  valueTitle: {
    fontSize: "1.3rem",
    fontWeight: "700",
    marginBottom: "10px",
    color: "#0f172a",
  },

  valueDesc: {
    color: "#475569",
    lineHeight: "1.7",
  },

  boxContainer: {
    maxWidth: "1100px",
    margin: "auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
    gap: "40px",
  },

  box: {
    background: "linear-gradient(135deg,#2563eb,#1e40af)",
    color: "#ffffff",
    padding: "48px",
    borderRadius: "26px",
    boxShadow: "0 30px 60px rgba(0,0,0,0.25)",
  },

  boxAlt: {
    background: "linear-gradient(135deg,#0f172a,#334155)",
    color: "#ffffff",
    padding: "48px",
    borderRadius: "26px",
    boxShadow: "0 30px 60px rgba(0,0,0,0.25)",
  },

  boxTitle: {
    fontSize: "1.6rem",
    fontWeight: "800",
    marginBottom: "12px",
  },
};

export default About;
