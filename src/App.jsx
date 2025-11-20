import { useEffect } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skill";
import AOS from "aos";
import "aos/dist/aos.css";
import Showcase from "./components/Showcase";
import Experience from "./components/Experience";

function App() {


useEffect(() => {
  AOS.init({
    duration: 1200,  // animation slow
    once: false,     // scroll panna re-animate aagum
    easing: "ease-in-out",
  });
}, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
       <Skills /> 
       <Showcase/>
       <Experience/>
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
