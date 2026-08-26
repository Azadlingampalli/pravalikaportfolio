import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Research from "./Research";
import Education from "./Education";
import Certifications from "./Certifications";
import ResumeSection from "./ResumeSection";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Portfolio() {
  return (
    <div data-testid="portfolio-page" className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Education />
      <Certifications />
      <ResumeSection />
      <Contact />
      <Footer />
    </div>
  );
}