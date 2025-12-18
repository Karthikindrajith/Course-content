import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./Components/Hero/Hero";
import Service from "./pages/Service";
import About from "./pages/About";
import Placement from "./pages/Placement";
import Contact from "./pages/Contact";
import Courses from "./pages/Course";
import EnrollForm from "./pages/EnrollForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/services" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/placements" element={<Placement />} />
        <Route path="/courses" element={<Courses/>} />
        <Route path="/Enroll" element={<EnrollForm/>} />
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
