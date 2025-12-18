import React from "react";
import {
  FaBriefcase,
  FaUserTie,
  FaBuilding,
  FaClipboardCheck,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";

const Placement = () => {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative py-28 text-center bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Placement <span className="text-yellow-300">Support</span>
        </h1>
        <p className="mt-5 text-lg max-w-2xl mx-auto opacity-90">
          Structured placement assistance to transform learners into industry-ready professionals.
        </p>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-slate-100">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Card */}
          {[
            {
              icon: <FaClipboardCheck />,
              title: "Resume Building",
              desc: "Industry-ready resumes tailored for specific job roles and companies.",
            },
            {
              icon: <FaUserTie />,
              title: "Mock Interviews",
              desc: "Technical & HR mock interviews to build confidence and clarity.",
            },
            {
              icon: <FaBriefcase />,
              title: "Job Assistance",
              desc: "Referrals and guidance for internships, junior & fresher roles.",
            },
            {
              icon: <FaBuilding />,
              title: "Hiring Partners",
              desc: "Strong connections with startups, IT firms & software companies.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-xl hover:-translate-y-3 transition-all duration-300"
            >
              <div className="absolute -top-6 left-8 bg-primary text-white p-4 rounded-2xl shadow-lg text-2xl">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-dark mt-8 mb-3">
                {item.title}
              </h3>
              <p className="text-dark2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ================= PROCESS ================= */}
        <div className="container mx-auto mt-28 text-center max-w-5xl">
          <h3 className="text-3xl md:text-4xl font-extrabold text-dark mb-14">
            Our <span className="text-primary">Placement Process</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {[
              "Skill Training",
              "Resume & Portfolio",
              "Mock Interviews",
              "Placement Support",
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                <div className="text-primary text-3xl mb-4">
                  <FaCheckCircle />
                </div>
                <h4 className="font-bold text-lg mb-2">{step}</h4>
                <p className="text-dark2">
                  Step-by-step structured approach ensuring career success.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING ================= */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 to-blue-700 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
          We Don’t Just Place Students.
        </h2>
        <p className="max-w-3xl mx-auto text-lg opacity-90">
          We build confidence, skills, and long-term careers through practical
          learning and real-world exposure.
        </p>
      </section>

      <Footer />
    </>
  );
};

export default Placement;
