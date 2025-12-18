import { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "../../images/logo.jpeg";

const NavbarMenu = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Courses", path: "/courses" },
  { id: 3, title: "Services", path: "/services" },
  { id: 4, title: "About", path: "/about" },
  { id: 5, title: "Contact", path: "/contact" },
  { id: 6, title: "Placements", path: "/placements" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50">
      {/* ===== NAVBAR ===== */}
      <nav className="backdrop-blur-xl bg-white/70 border-b border-gray-200/40 shadow-sm">
        <div className="container flex items-center justify-between py-4 font-poppins">

          {/* ===== LOGO ===== */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <img
              src={logo}
              alt="Logo"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="text-2xl font-extrabold tracking-tight text-dark">
              Course & Content
            </span>
          </motion.div>

          {/* ===== DESKTOP MENU ===== */}
          <ul className="hidden md:flex items-center gap-12 text-dark font-semibold text-lg">
            {NavbarMenu.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.id} className="relative group">
                  <Link
                    to={item.path}
                    className={`transition ${
                      isActive ? "text-primary" : "hover:text-primary"
                    }`}
                  >
                    {item.title}
                  </Link>

                  {/* Active / Hover underline */}
                  <span
                    className={`
                      absolute left-0 -bottom-2 h-[3px] rounded-full
                      bg-gradient-to-r from-blue-500 to-indigo-600
                      transition-all duration-300
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                    `}
                  ></span>
                </li>
              );
            })}
          </ul>

          {/* ===== MOBILE ICON ===== */}
          <div
            className="md:hidden text-4xl cursor-pointer text-dark"
            onClick={() => setOpen(!open)}
          >
            {open ? <IoMdClose /> : <IoMdMenu />}
          </div>
        </div>
      </nav>

      {/* ===== MOBILE MENU ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 backdrop-blur-xl shadow-xl"
          >
            <ul className="flex flex-col items-center gap-8 py-10 text-lg font-semibold text-dark">
              {NavbarMenu.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className="hover:text-primary transition"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
