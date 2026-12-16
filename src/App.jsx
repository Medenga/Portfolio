import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Experiences from './pages/Experiences';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      {/* 
        h-screen & overflow-hidden : force l'application à faire exactement la hauteur de l'écran 
        et empêche la fenêtre globale de défiler.
      */}
      <div className="h-screen  overflow-hidden bg-[#F8F7F4] text-[#1A1A1A] font-sans flex flex-col">
        
        {/* Navbar fixe en haut */}
        <Navbar />

        {/* 
          flex-1 & overflow-y-auto : Seule cette zone centrale prend tout l'espace restant 
          et gère son propre défilement vertical.
        */}
        <main className="flex-1 overflow-y-auto flex flex-col justify-between">
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/competences" element={<Skills />} />
              <Route path="/projets" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>

          {/* Le Footer reste en bas de la zone scrollable du contenu */}
          <Footer className="sticky bottom-0 overflow-hidden" />
        </main>

      </div>
    </Router>
  );
}