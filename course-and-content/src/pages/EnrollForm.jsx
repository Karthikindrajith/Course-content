import axios from "axios";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhoneAlt, FaBook } from "react-icons/fa";

const EnrollForm = ({ close }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT FORM =================
  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/enroll/",
        form,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess("Enrollment Successful ");

      // reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        course: "",
      });

      setTimeout(() => {
        close();
      }, 1500);

    } catch (error) {
      console.error(error);
      alert("Backend error – data not saved");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <motion.form
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onSubmit={submitForm}
        className="bg-white p-8 rounded-3xl w-[420px] shadow-2xl"
      >
        <h3 className="text-3xl font-extrabold mb-2 text-center text-primary">
          Enroll Now
        </h3>
        <p className="text-center text-gray-500 mb-6">
          Start your IT career today
        </p>

        {/* NAME */}
        <div className="relative mb-4">
          <FaUser className="absolute top-4 left-4 text-gray-400" />
          <input
            type="text"
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* EMAIL */}
        <div className="relative mb-4">
          <FaEnvelope className="absolute top-4 left-4 text-gray-400" />
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* PHONE */}
        <div className="relative mb-4">
          <FaPhoneAlt className="absolute top-4 left-4 text-gray-400" />
          <input
            type="text"
            name="phone"
            value={form.phone}
            placeholder="Phone Number"
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* COURSE */}
        <div className="relative mb-6">
          <FaBook className="absolute top-4 left-4 text-gray-400" />
          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary outline-none bg-white"
          >
            <option value="">Select Course</option>
            <option value="Python Full Stack">Python Full Stack</option>
            <option value="MERN Stack">MERN Stack</option>
            <option value="Frontend Development">Frontend Development</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <p className="text-green-600 text-center font-semibold mb-4">
            {success}
          </p>
        )}

        {/* BUTTONS */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:scale-105 transition"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

          <button
            type="button"
            onClick={close}
            className="flex-1 border py-3 rounded-xl font-semibold hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default EnrollForm;
