import axios from "axios";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaTools,
} from "react-icons/fa";

const ServiceEnquiryForm = ({ close }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
     await axios.post(
    "https://courseandcontent.com/api/service-enquiry/",
    form
  );
      setSuccess("Request Sent Successfully ");
      setTimeout(close, 1500);
    } catch (error) {
      alert("Something went wrong");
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
        <h3 className="text-3xl font-extrabold mb-4 text-center text-primary">
          Service Enquiry
        </h3>

        {/* NAME */}
        <div className="relative mb-4">
          <FaUser className="absolute top-4 left-4 text-gray-400" />
          <input
            name="name"
            placeholder="Your Name"
            required
            onChange={handleChange}
            className="w-full pl-12 py-3 border rounded-xl"
          />
        </div>

        {/* EMAIL */}
        <div className="relative mb-4">
          <FaEnvelope className="absolute top-4 left-4 text-gray-400" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            onChange={handleChange}
            className="w-full pl-12 py-3 border rounded-xl"
          />
        </div>

        {/* PHONE */}
        <div className="relative mb-4">
          <FaPhoneAlt className="absolute top-4 left-4 text-gray-400" />
          <input
            name="phone"
            placeholder="Phone Number"
            required
            onChange={handleChange}
            className="w-full pl-12 py-3 border rounded-xl"
          />
        </div>

        {/* SERVICE */}
        <div className="relative mb-4">
          <FaTools className="absolute top-4 left-4 text-gray-400" />
          <select
            name="service"
            required
            onChange={handleChange}
            className="w-full pl-12 py-3 border rounded-xl bg-white"
          >
            <option value="">Select Service</option>
            <option>Web Development</option>
            <option>Software Development</option>
            <option>SEO Optimization</option>
            <option>Digital Marketing</option>
            <option>24/7 Support</option>
          </select>
        </div>

        {/* MESSAGE */}
        <textarea
          name="message"
          placeholder="Your Requirement"
          rows="3"
          onChange={handleChange}
          className="w-full p-3 border rounded-xl mb-4"
        />

        {success && (
          <p className="text-green-600 text-center mb-3 font-semibold">
            {success}
          </p>
        )}

        <div className="flex gap-4">
          <button
            disabled={loading}
            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold"
          >
            {loading ? "Sending..." : "Submit"}
          </button>

          <button
            type="button"
            onClick={close}
            className="flex-1 border py-3 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default ServiceEnquiryForm;
