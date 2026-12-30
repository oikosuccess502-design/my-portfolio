import React from 'react';

import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Skills from './Pages/Skills';
import Education from './Pages/Education';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import Footer from './Components/Footer';
import './Styles/App.css';
import './Styles/Responsive.css';

import './Styles/App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <Home />
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />

      <Footer />
    </div>
  );
}

export default App;
