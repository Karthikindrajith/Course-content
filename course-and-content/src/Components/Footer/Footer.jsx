import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white pt-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-14 pb-16 px-6">

        {/* ===== BRAND ===== */}
        <div>
          <h2 className="text-2xl font-extrabold text-primary mb-4">
            Course & Content
          </h2>
          <p className="text-gray-400 leading-relaxed">
            We provide industry-ready training, real-time projects, internships,
            and dedicated placement support to build successful IT careers.
          </p>
        </div>

        {/* ===== QUICK LINKS ===== */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/courses" className="hover:text-primary">Courses</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/placements" className="hover:text-primary">Placements</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        {/* ===== COURSES ===== */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Our Courses</h3>
          <ul className="space-y-3 text-gray-400">
            <li>Python Full Stack</li>
            <li>MERN Stack</li>
            <li>Frontend Development</li>
            <li>Backend Development</li>
            <li>Software Testing</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* ===== CONTACT ===== */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Contact Us</h3>

          <div className="space-y-4 text-gray-400">
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-primary" />
              <span>+91 73958 14082</span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-primary" />
              <span>info@courseandcontent.com</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-primary" />
              <span>Coimbatore, Tamil Nadu, India</span>
            </div>
          </div>

          {/* ===== SOCIAL ICONS ===== */}
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.facebook.com/courseandcontent"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:scale-110 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/courseandcontent"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/company/courseandcontent"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:scale-110 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="border-t border-white/10 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Course & Content. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
