import { useState } from "react";
import {
  FaPython,
  FaReact,
  FaDatabase,
  FaLaptopCode,
  FaNodeJs,
  FaBullhorn,
  FaChartLine,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiGoogleads,
  SiFacebook,
  SiInstagram,
} from "react-icons/si";

import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import EnrollForm from "./EnrollForm";

const Courses = () => {
  const [openEnroll, setOpenEnroll] = useState(false);

  const courses = [
    {
      id: 1,
      title: "Python Full Stack",
      desc: "Python, Django, REST API, React, MySQL with real-time projects and placement support.",
      duration: "6 Months",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      icon: <FaPython className="text-4xl text-yellow-400" />,
    },
    {
      id: 2,
      title: "Frontend Development",
      desc: "HTML, CSS, JavaScript, React with modern UI/UX practices.",
      duration: "4 Months",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      icon: <FaReact className="text-4xl text-cyan-400" />,
    },
    {
      id: 3,
      title: "Backend Development",
      desc: "Python, Django, REST Framework, MySQL, PostgreSQL.",
      duration: "5 Months",
      image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2",
      icon: <FaDatabase className="text-4xl text-indigo-500" />,
    },
    {
      id: 4,
      title: "Software Testing",
      desc: "Manual Testing, Automation basics, Selenium, real-time test cases.",
      duration: "3 Months",
      image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
      icon: <FaLaptopCode className="text-4xl text-orange-400" />,
    },
    {
      id: 5,
      title: "MERN Stack Development",
      desc: "MongoDB, Express.js, React.js, Node.js with real-time full stack projects.",
      duration: "3 Months",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <SiMongodb className="text-green-600" />
          <SiExpress className="text-gray-800" />
          <FaReact className="text-cyan-500" />
          <FaNodeJs className="text-green-700" />
        </div>
      ),
    },
    {
      id: 6,
      title: "Digital Marketing",
      desc: "SEO (On-page & Off-page), Google Ads & Paid Campaigns, Social Media Marketing, Content & Email Marketing, Website & Traffic Analytics (Google Analytics).",
      duration: "3 Months",
      image:
        "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=80",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <FaBullhorn className="text-orange-500" />
          <SiGoogleads className="text-blue-600" />
          <SiFacebook className="text-blue-700" />
          <SiInstagram className="text-pink-500" />
          <FaChartLine className="text-green-600" />
        </div>
      ),
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 text-center bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Our <span className="text-yellow-300">Courses</span>
        </h1>
        <p className="mt-5 text-lg max-w-2xl mx-auto opacity-90">
          Industry-oriented programs designed to build real-world skills.
        </p>
      </section>

      {/* COURSES */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-slate-100">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 transition-all duration-300 flex flex-col"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-8 flex flex-col flex-1">
                <div className="mb-4">{course.icon}</div>

                <h3 className="text-xl font-bold mb-2">
                  {course.title}
                </h3>

                <p className="text-gray-600 mb-5 flex-1">
                  {course.desc}
                </p>

                <div className="flex items-center justify-between">
                  <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold">
                    {course.duration}
                  </span>

                  <button className="text-primary font-semibold hover:underline">
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="container mt-28 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-6">
            Ready to Start Your Tech Career?
          </h3>
          <p className="mb-8 max-w-2xl mx-auto text-gray-600">
            Learn from industry experts, work on real projects, and get placement support.
          </p>

          <button
            onClick={() => setOpenEnroll(true)}
            className="bg-primary text-white px-12 py-4 rounded-full font-bold text-lg hover:scale-105 transition"
          >
            Enroll Now
          </button>

          {openEnroll && <EnrollForm close={() => setOpenEnroll(false)} />}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Courses;
