
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { IoIosArrowRoundForward } from "react-icons/io";

import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../Footer/Footer";

import HeroImg from "../../assets/paklm.jpeg";
import BodyImg2 from "../../assets/good.jpeg";

// WHY CHOOSE US images
import ProjectImg from "../../assets/project.jpeg";
import MentorImg from "../../assets/mentor.jpeg";
import PlacementImg from "../../assets/placement.jpeg";
import CareerImg from "../../assets/carrer.jpeg";
import EnrollForm from "../../pages/EnrollForm";
import { useState } from "react";

/* ================= ANIMATION ================= */
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

/* ================= DATA ================= */
const whyChooseUs = [
  {
    img: ProjectImg,
    title: "Real-Time Projects",
    desc: "Hands-on experience with live industry-level projects.",
  },
  {
    img: MentorImg,
    title: "Expert Mentors",
    desc: "Learn from experienced professionals with real-world expertise.",
  },
  {
    img: PlacementImg,
    title: "Placement Support",
    desc: "Resume building, mock interviews, and job assistance.",
  },
  {
    img: CareerImg,
    title: "Career Focused",
    desc: "Structured learning path designed for long-term career growth.",
  },
];

const Hero = () => {
  /* ===== Stats scroll trigger ===== */
   const [openEnroll, setOpenEnroll] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-white to-indigo-100">
        <Navbar />

        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />

        <div className="container relative grid grid-cols-1 md:grid-cols-2 items-center min-h-[650px] gap-12">
          {/* LEFT */}
          <motion.div variants={fadeUp} initial="initial" animate="animate">
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-dark leading-snug">
              Accelerate Your Career <br />
              <span className="text-primary">Cutting Edge Training</span> <br />
              and Internship
            </h1>

            <p className="text-dark2 mt-6 text-lg">
              Learn in-demand skills, work on real-time projects, gain hands-on
              internship experience, and receive structured placement training.
            </p>

            <button
            onClick={() => setOpenEnroll(true)}
            
            className="primary-btn mt-10 flex items-center gap-2 text-lg">
              Get Started
              <IoIosArrowRoundForward className="text-3xl" />
            </button>
           {openEnroll && <EnrollForm close={() => setOpenEnroll(false)} />}
          </motion.div>

          {/* RIGHT */}
          <motion.div variants={fadeUp} initial="initial" animate="animate">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={HeroImg}
                alt="Hero"
                className="w-full h-[420px] md:h-[520px] object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-32 bg-gradient-to-br from-primary/10 via-white to-indigo-100">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold">
              Why Choose <span className="text-primary">Us?</span>
            </h2>
            <p className="text-dark2 mt-4 text-lg">
              We build careers with real-world exposure, expert mentoring, and
              structured placement support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="group bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl hover:-translate-y-4 transition-all duration-300"
              >
                {/* IMAGE */}
                <div className="h-44 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-8 text-center">
                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-dark2 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="mt-4 mx-auto h-[3px] w-12 bg-primary rounded-full group-hover:w-20 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section ref={ref} className="py-28 bg-[#020617]">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { end: 500, label: "Students Trained" },
            { end: 120, label: "Placements" },
            { end: 15, label: "Mentors" },
            { end: 10, label: "Courses" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl shadow-xl"
            >
              <h3 className="text-4xl md:text-5xl font-extrabold text-primary mb-2">
                {inView ? (
                  <CountUp start={0} end={item.end} duration={2.5} />
                ) : (
                  0
                )}
                +
              </h3>
              <p className="text-white/80 font-semibold">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= IMAGE SECTION ================= */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-primary/10">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-6">
              Learn. Build. <span className="text-primary">Get Placed.</span>
            </h2>
            <p className="text-dark2 mb-6">
              Confidence, real projects, and industry exposure guaranteed.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-full">
              Explore Courses
            </button>
          </div>

          <img
            src={BodyImg2}
            alt="Placement"
            className="rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
          <section className="py-24 bg-gradient-to-r from-primary to-indigo-600 text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">
          Ready to Start Your IT Career?
        </h2>

        <button
          onClick={() => setOpenEnroll(true)}
          className="bg-white text-primary px-12 py-4 rounded-full font-bold text-lg"
        >
          Enroll Now
        </button>
      </section>

      {/* ===== POPUP FORM ===== */}
      {openEnroll && <EnrollForm close={() => setOpenEnroll(false)} />}

      <Footer />
    </>
  );
};

export default Hero;
