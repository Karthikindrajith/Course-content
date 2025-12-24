import { useState } from "react";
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
  const [openForm, setOpenForm] = useState(false);

  const services = [
    {
      id: 1,
      title: "Web Development",
      desc: "Modern, responsive and high-performance websites using latest technologies.",
      icon: <FaCode className="text-blue-600 text-4xl" />,
    },
    {
      id: 2,
      title: "Software Development",
      desc: "Custom software solutions tailored to business needs with scalability.",
      icon: <FaLaptopCode className="text-indigo-600 text-4xl" />,
    },
    {
      id: 3,
      title: "SEO Optimization",
      desc: "Improve your website ranking, traffic and online visibility.",
      icon: <FaSearch className="text-green-600 text-4xl" />,
    },
    {
      id: 4,
      title: "24/7 Support",
      desc: "Round-the-clock technical support for smooth business operations.",
      icon: <FaHeadset className="text-purple-600 text-4xl" />,
    },
    {
      id: 5,
      title: "Digital Marketing",
      desc: "SEO, Google Ads, social media marketing and analytics-driven growth.",
      icon: <FaUserGraduate className="text-pink-600 text-4xl" />,
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 text-center bg-gradient-to-br from-slate-900 via-indigo-700 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Our <span className="text-yellow-300">Services</span>
        </h1>
        <p className="mt-5 text-lg max-w-2xl mx-auto opacity-90">
          Smart IT Solutions Built to Accelerate Your Growth 🚀
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-slate-100">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-3 transition-all duration-300 flex flex-col"
            >
              <div className="mb-6">{service.icon}</div>

              <h3 className="text-xl font-bold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6 flex-1">
                {service.desc}
              </p>

              <button
                onClick={() => setOpenForm(true)}
                className="mt-auto inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                Request Service <FaCheckCircle />
              </button>
            </div>
          ))}
        </div>

        {/* WORKING PROCESS */}
        <div className="container mx-auto mt-32 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-16">
            Our <span className="text-primary">Working Process</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {["Consult", "Plan", "Build", "Launch"].map((step, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition"
              >
                <span className="text-3xl font-extrabold text-primary">
                  0{i + 1}
                </span>
                <h4 className="mt-3 text-xl font-bold">{step}</h4>
                <p className="mt-2 text-gray-600">
                  Structured approach ensuring quality delivery at every stage.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* POPUP */}
        {openForm && (
          <ServiceEnquiryForm close={() => setOpenForm(false)} />
        )}
      </section>

      <Footer />
    </>
  );
};

export default Service;
