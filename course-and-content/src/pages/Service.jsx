import React, { useState } from "react";
import {
  FaCode,
  FaLaptopCode,
  FaSearch,
  FaHeadset,
  FaUserGraduate,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import ServiceEnquiryForm from "./ServiceEnquiryForm";

const Service = () => {
  const [active, setActive] = useState(null);
  const [openForm, setOpenForm] = useState(false);

  const services = [
    {
      id: 1,
      icon: <FaCode />,
      title: "Web Development",
      desc: "Modern, responsive and high-performance websites using latest technologies.",
    },
    {
      id: 2,
      icon: <FaLaptopCode />,
      title: "Software Development",
      desc: "Custom software solutions tailored to business needs with scalability.",
    },
    {
      id: 3,
      icon: <FaSearch />,
      title: "SEO Optimization",
      desc: "Improve your website ranking, traffic and online visibility.",
    },
    {
      id: 4,
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "Round-the-clock technical support for smooth business operations.",
    },
    {
      id: 5,
      icon: <FaUserGraduate />,
      title: "Digital Marketing",
      desc: "SEO, Google Ads, social media marketing and analytics-driven growth.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Our <span style={{ color: "#fde047" }}>Services</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Smart IT solutions designed to accelerate your growth
        </p>
      </section>

      {/* ===== SERVICES ===== */}
      <div style={styles.page}>
        <section style={styles.section}>
          <div style={styles.cardContainer}>
            {services.map((item) => (
              <div
                key={item.id}
                style={{
                  ...styles.card,
                  background:
                    active === item.id
                      ? "linear-gradient(135deg,#2563eb,#1e40af)"
                      : "#ffffff",
                  color: active === item.id ? "#ffffff" : "#1e293b",
                  transform:
                    active === item.id
                      ? "translateY(-10px)"
                      : "translateY(0)",
                }}
                onMouseEnter={() => setActive(item.id)}
                onMouseLeave={() => setActive(null)}
              >
                <div
                  style={{
                    ...styles.icon,
                    color:
                      active === item.id ? "#fde047" : "#2563eb",
                  }}
                >
                  {item.icon}
                </div>

                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDesc}>{item.desc}</p>

                <button
                  onClick={() => setOpenForm(true)}
                  style={styles.cardButton}
                >
                  Request Service →
                </button>

                {active === item.id && (
                  <div style={styles.activeBadge}>
                    <FaCheckCircle /> Premium Service
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===== PROCESS ===== */}
        <section style={styles.processSection}>
          <h2 style={styles.processTitle}>
            Our <span style={{ color: "#2563eb" }}>Working Process</span>
          </h2>

          <div style={styles.processGrid}>
            {["Consult", "Plan", "Build", "Launch"].map((step, i) => (
              <div key={i} style={styles.processCard}>
                <span style={styles.stepNumber}>0{i + 1}</span>
                <h4>{step}</h4>
                <p>
                  Structured approach ensuring quality delivery at every stage.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== REQUEST SERVICE POPUP ===== */}
        {openForm && (
          <ServiceEnquiryForm close={() => setOpenForm(false)} />
        )}
      </div>

      <Footer />
    </>
  );
};

/* ================= STYLES ================= */

const styles = {
  hero: {
    height: "65vh",
    background:
      "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
  },

  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "800",
    marginBottom: "10px",
  },

  heroSubtitle: {
    fontSize: "1.2rem",
    opacity: 0.9,
    maxWidth: "650px",
  },

  page: {
    background: "#f8fafc",
    padding: "90px 20px",
    fontFamily: "Poppins, sans-serif",
  },

  section: {
    maxWidth: "1200px",
    margin: "0 auto 120px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "35px",
  },

  card: {
    padding: "40px 30px",
    borderRadius: "22px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    transition: "all 0.4s ease",
    cursor: "pointer",
    position: "relative",
  },

  icon: {
    fontSize: "3.2rem",
    marginBottom: "20px",
  },

  cardTitle: {
    fontSize: "1.4rem",
    fontWeight: "700",
    marginBottom: "10px",
  },

  cardDesc: {
    lineHeight: "1.7",
    opacity: 0.9,
    marginBottom: "20px",
  },

  cardButton: {
    padding: "10px 22px",
    borderRadius: "22px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },

  activeBadge: {
    marginTop: "15px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "#fde047",
  },

  processSection: {
    maxWidth: "1200px",
    margin: "auto",
    textAlign: "center",
  },

  processTitle: {
    fontSize: "2.5rem",
    fontWeight: "800",
    marginBottom: "60px",
    color: "#1e293b",
  },

  processGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "30px",
  },

  processCard: {
    background: "#ffffff",
    padding: "35px",
    borderRadius: "18px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.08)",
  },

  stepNumber: {
    display: "inline-block",
    fontSize: "1.8rem",
    fontWeight: "800",
    color: "#2563eb",
    marginBottom: "10px",
  },
};

export default Service;
