import { useState } from "react";
import {
  FaPython,
  FaReact,
  FaDatabase,
  FaLaptopCode,
  FaNodeJs,
  FaBullhorn,
  FaChartLine,FaHtml5,FaCss3Alt,FaJsSquare,FaBug,FaVial,
  FaServer,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiGoogleads,
  SiFacebook,
  SiInstagram,
  SiMysql,SiPostgresql,SiDjango,SiSelenium,SiCypress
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
      duration: "3 Months",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <FaPython className="text-blue-600" />
          <FaDatabase className="text-blue-600" />
          <FaReact className="text-cyan-600" />
          <FaServer className="text-gray-600" />
        </div>
      ),
    },
    {
      id: 2,
      title: "Frontend Development",
      desc: "HTML, CSS, JavaScript, React with modern UI/UX practices.",
      duration: "3 Months",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <FaHtml5 className="text-orange-600" />
          <FaCss3Alt className="text-cyan-600" />
          <FaJsSquare className="text-yellow-600" />
          <FaReact className="text-blue-600" />
        </div>
      ),   
     },
    {
      id: 3,
      title: "Backend Development",
      desc: "Python, Django, REST Framework, MySQL, PostgreSQL.",
      duration: "3 Months",
      image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <FaPython className="text-blue-600" />
          <SiMysql className="text-blue-600" />
          <SiPostgresql className="text-cyan-600" />
          <SiDjango className="text-green-600" />
        </div>
      ),
    },
    {
      id: 4,
      title: "Software Testing",
      desc: "Manual Testing, Automation basics, Selenium, real-time test cases.",
      duration: "3 Months",
      image: "data:image/png;base64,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",
      icon: (
        <div className="flex items-center gap-3 text-3xl">
          <FaBug className="text-red-600" />
          <FaVial className="text-purple-600" />
          <SiCypress className="text-blue-600" />
          <SiSelenium className="text-green-600" />
        </div>
      ),   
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
          <SiExpress className="text-gray-600" />
          <FaReact className="text-cyan-600" />
          <FaNodeJs className="text-green-600" />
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
          <FaBullhorn className="text-orange-600" />
          <SiGoogleads className="text-blue-600" />
          <SiFacebook className="text-blue-600" />
          <SiInstagram className="text-pink-600" />
          <FaChartLine className="text-green-600" />
        </div>
      ),
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative py-28 text-center bg-gradient-to-br from-slate-900 via-indigo-700 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Our <span className="text-yellow-300">Courses</span>
        </h1>
        <p className="mt-5 text-lg max-w-2xl mx-auto opacity-90">
              Practical, industry-driven programs that prepare you for real careers.        </p>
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
