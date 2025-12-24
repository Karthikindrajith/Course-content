import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";


import CEOImg from "../assets/ceo.jpeg";
import COOImg from "../assets/good.jpeg";
import WhatsAppFloat from "./WhatsAppFloat";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ WhatsApp Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = "917395814082";

    const msg = `
Hello 
Welcome To Course And  Content 

Name: ${form.name}
Email: ${form.email}
Message: ${form.message}
    `;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 text-center bg-gradient-to-br from-blue-900 via-indigo-800 to-blue-600 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Contact <span className="text-yellow-300">Us</span>
        </h1>
        <p className="mt-5 text-lg max-w-2xl mx-auto opacity-90">
          Let’s talk about training, services, internships & career growth.
        </p>
      </section>

      {/* LEADERS */}
      <section className="py-24 bg-white">
        <h2 className="text-3xl font-extrabold text-center mb-16">
          Leadership <span className="text-primary">Team</span>
        </h2>

        <div className="container mx-auto flex flex-col md:flex-row justify-center gap-16">
          {[
            {
              img: CEOImg,
              name: "Karthik Indrajith",
              role: "Founder & CEO",
              desc: "Industry-focused training and real-time leadership.",
            },
            {
              img: COOImg,
              name: "Praveen",
              role: "Co-Founder & COO",
              desc: "Operations and growth strategist.",
            },
          ].map((p, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-3xl shadow-xl text-center"
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-40 h-40 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="text-primary font-semibold">{p.role}</p>
              <p className="text-gray-600 mt-4">{p.desc}</p>

              <div className="flex justify-center gap-6 mt-6">
                <FaLinkedin className="text-3xl text-[#0A66C2]" />
                <FaInstagram className="text-3xl text-pink-500" />
                <FaFacebook className="text-3xl text-[#1877F2]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-bold mb-10">Get In Touch</h3>

            {[
              { icon: <FaPhoneAlt />, text: "+91 73958 14082" },
              { icon: <FaEnvelope />, text: "info@courseandcontent.com" },
              { icon: <FaMapMarkerAlt />, text: "Coimbatore, Tamil Nadu" },
            ].map((i, idx) => (
              <div
                key={idx}
                className="flex gap-5 bg-white p-6 mb-4 rounded-xl shadow"
              >
                <span className="text-primary text-xl">{i.icon}</span>
                <span>{i.text}</span>
              </div>
            ))}
          </div>

          <div className="bg-white p-12 rounded-3xl shadow-xl">
            <h3 className="text-3xl font-bold mb-8">
              Send Message via WhatsApp
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-5 py-4"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-5 py-4"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-5 py-4"
              />

              <button
                type="submit"
                className="bg-green-500 text-white px-10 py-4 rounded-full text-lg hover:scale-105 transition"
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />

      {/* ✅ Floating WhatsApp Button */}
      <WhatsAppFloat/>
    </>
  );
};

export default Contact;
