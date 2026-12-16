import React from 'react';
import { cvData } from '../data/cvData';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="border-b border-[#1A1A1A] pb-8 mb-12">
        <p className="text-xs tracking-widest text-[#073925] font-mono mb-2">02. À PROPOS</p>
        <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A]">Philosophie & Vision</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7 space-y-6 text-[#1A1A1A]/80 leading-relaxed">
          <p className="text-xl font-serif text-[#1A1A1A] leading-snug">
            "{cvData.profile.about}"
          </p>
          <p>
            Mon approche privilégie la simplicité, la clarté typographique et l'efficacité technique. Chaque composant est pensé pour offrir une navigation fluide tout en conservant une structure de code maintenable.
          </p>
          <p>
            Basé à {cvData.profile.location}, je travaille régulièrement sur des projets allant de l'application web complexe à la vitrine numérique éditoriale.
          </p>
        </div>

        <div className="md:col-span-5 bg-[#EFECE6] p-8 border border-[#1A1A1A]/20 space-y-4">
          <h2 className="text-xs tracking-widest font-mono text-[#1A1A1A] border-b border-[#1A1A1A]/20 pb-2">INFORMATIONS CLEFS</h2>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs text-[#1A1A1A]/60 block uppercase">Localisation</span>
              <span className="font-serif text-[#1A1A1A]">{cvData.profile.location}</span>
            </div>
            <div>
              <span className="text-xs text-[#1A1A1A]/60 block uppercase">Email</span>
              <span className="font-serif text-[#1A1A1A]">{cvData.profile.email}</span>
            </div>
            <div>
              <span className="text-xs text-[#1A1A1A]/60 block uppercase">Téléphone</span>
              <span className="font-serif text-[#1A1A1A]">{cvData.profile.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}