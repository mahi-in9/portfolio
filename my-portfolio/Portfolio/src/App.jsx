import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [selectedInquiry, setSelectedInquiry] = useState("");

  return (
    <div className="min-h-screen bg-[#faf8f4] dark:bg-[#07070a] text-[#141418] dark:text-[#f4f1ea] transition-colors duration-500">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <About />
        <Projects />
        <Skills />
        <Services onSelectService={setSelectedInquiry} />
        <Achievements />
        <Contact prefillSubject={selectedInquiry} />
      </main>
      <Footer />
    </div>
  );
}
