import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', label: '01. ACCUEIL' },
  { path: '/a-propos', label: '02. À PROPOS' },
  { path: '/experiences', label: '03. PARCOURS' },
  { path: '/competences', label: '04. COMPÉTENCES' },
  { path: '/projets', label: '05. PROJETS' },
  { path: '/contact', label: '06. CONTACT' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Gère la classe 'dark-mode' sur l'élément html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Bloque le défilement du conteneur principal quand le menu mobile est ouvert
    useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
        if (isOpen) {
        mainElement.style.overflow = 'hidden';
        } else {
        mainElement.style.overflow = 'auto';
        }
    }
    }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F8F7F4] border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <NavLink 
            to="/" 
            onClick={() => setIsOpen(false)}
            className="text-lg font-serif tracking-tight font-semibold text-[#1A1A1A] z-50"
          >
            Iris
          </NavLink>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-[8px] tracking-widest transition-colors duration-200 font-[200]${
                    isActive ? 'text-[#073925] border-b border-[#073925] text-[10.5px] font-[1000]' : 'text-[#1A1A1A] hover:text-[#073925] font-[200]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            
            {/* Bouton Mode Nuit Desktop */}
            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label={isDarkMode ? "Activer le mode clair" : "Activer le mode sombre"}
              className={`cursor-pointer text-xs tracking-widest px-3 py-1.5 transition-colors flex items-center justify-center ${
                isDarkMode
                  ? "border-[#F8F7F4] text-[#1A1A1A]"
                  : "border-[#1A1A1A] text-[#1A1A1A]"
              }`}
            >
              {isDarkMode ? (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>
          </nav>

          {/* Boutons Mobile */}
          <div className="flex md:hidden items-center space-x-2 z-50">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-xs tracking-widest border border-[#1A1A1A] px-3 py-2 text-[#1A1A1A] bg-[#F8F7F4]"
            >
              {isDarkMode ? 'CLAIR' : 'NUIT'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xs tracking-widest border border-[#1A1A1A] px-3 py-2 text-[#1A1A1A] bg-[#F8F7F4] hover:bg-[#1A1A1A] hover:text-[#F8F7F4] transition-colors"
            >
              {isOpen ? 'FERMER' : 'MENU'}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Overlay Plein Écran */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-[#F8F7F4] md:hidden flex flex-col justify-between px-8 pt-28 pb-12 transition-all duration-300">
          <nav className="flex flex-col space-y-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-2xl font-serif tracking-wide border-b border-[#1A1A1A]/10 pb-3 transition-colors ${
                    isActive ? 'text-[#073925] font-bold pl-2 border-[#073925]' : 'text-[#1A1A1A] hover:text-[#073925]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-[#1A1A1A] pt-6 space-y-2 text-xs font-mono text-[#1A1A1A]/70">
            <p className="uppercase tracking-widest text-[#073925]">Alexandre Dupont</p>
            <p>Développeur Full-Stack & Designer</p>
            <p className="pt-2">alexandre.dupont@example.com</p>
          </div>
        </div>
      )}
    </>
  );
}