import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App(){

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    window.history.scrollRestoration = "manual";
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return(
    <>
      <Navbar />
      <Hero />
      <main>
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App