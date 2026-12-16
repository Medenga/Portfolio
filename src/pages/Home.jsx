import React from 'react';
import { Link } from 'react-router-dom';
import { cvData } from '../data/cvData';

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-8 space-y-8">
          <p className="text-xs tracking-widest text-[#073925] font-mono">01. INTRODUCTION</p>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1A1A1A] leading-tight">
            {cvData.profile.title}
          </h1>
          <p className="text-lg text-[#1A1A1A]/80 leading-relaxed max-w-2xl">
            {cvData.profile.tagline}
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/projets"
              className="border border-[#1A1A1A] bg-[#1A1A1A] text-[#F8F7F4] px-6 py-3 text-xs tracking-widest hover:bg-[#073925] hover:border-[#073925] transition-colors"
            >
              VOIR LES PROJETS
            </Link>
            <Link
              to="/contact"
              className="border border-[#1A1A1A] text-[#1A1A1A] px-6 py-3 text-xs tracking-widest hover:bg-[#1A1A1A] hover:text-[#F8F7F4] transition-colors"
            >
              ME CONTACTER
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 border-l border-[#1A1A1A] pl-8 space-y-8">
          {cvData.profile.stats.map((stat, idx) => (
            <div key={idx} className="border-b border-[#1A1A1A]/20 pb-4">
              <span className="block text-4xl font-serif text-[#1A1A1A]">{stat.value}</span>
              <span className="text-xs uppercase tracking-wider text-[#1A1A1A]/70">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}