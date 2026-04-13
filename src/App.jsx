// src/App.jsx
import React from "react";
import Navbar from "./components/ui/Navbar";
import Footer from "./components/ui/Footer";
import ScrollToTop from "./components/ui/ScrollToTop";

// Sections
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Courses from "./components/sections/Courses";
import Faculty from "./components/sections/Faculty";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Placements from "./components/sections/Placements";
import Testimonials from "./components/sections/Testimonials";
import Gallery from "./components/sections/Gallery";
import AdmissionForm from "./components/sections/AdmissionForm";

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <Faculty />
        <WhyChooseUs />
        <Placements />
        <Testimonials />
        <Gallery />
        <AdmissionForm />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
