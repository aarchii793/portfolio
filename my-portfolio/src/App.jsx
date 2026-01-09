import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import React from "react";
import Contact from "./components/Contact";
import Skills from "./components/Skills";


export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="px-2 md:px-38">

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/skills" element={<Skills />} />  
        
      </Routes>
      </div>
    </Router>
  );
}
