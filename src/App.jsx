import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Teaching from './components/Teaching';
import Contact from './components/Contact';

function App() {
  return (
    <main className="w-full">
      <Navbar />
      
      <Hero />

      <div className="max-w-[1200px] mx-auto px-6 space-y-24">
        <Skills />
        <Projects />
        <Teaching />
        <Contact />
      </div>

    </main>
  );
}

export default App;