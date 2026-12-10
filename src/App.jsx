import React from 'react';
import EvolveBackground from './components/EvolveBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Hobbies from './sections/Hobbies';
import Contact from './sections/Contact';

function App() {
  return (
    <>
      <EvolveBackground />
      <Navbar />
      
      <main className="relative w-full flex flex-col pt-20 sm:pt-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Hobbies />
        <Contact />
      </main>
      
      <Footer />
    </>
  );
}

export default App;
