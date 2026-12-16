import React from 'react';
import { cvData } from '../data/cvData';

export default function Experiences() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-16">
      <div>
        <div className="border-b border-[#1A1A1A] pb-8 mb-12">
          <p className="text-xs tracking-widest text-[#073925] font-mono mb-2">03. PARCOURS</p>
          <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A]">Expériences Professionnelles</h1>
        </div>

        <div className="space-y-8">
          {cvData.experiences.map((exp) => (
            <div key={exp.id} className="border-b border-[#1A1A1A]/20 pb-8 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3 text-xs font-mono text-[#073925]">{exp.period}</div>
              <div className="md:col-span-9 space-y-2">
                <h2 className="text-xl font-serif text-[#1A1A1A]">{exp.role} — <span className="italic">{exp.company}</span></h2>
                <p className="text-xs text-[#1A1A1A]/60">{exp.location}</p>
                <p className="text-sm text-[#1A1A1A]/80">{exp.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs border border-[#1A1A1A]/30 px-2 py-0.5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="border-b border-[#1A1A1A] pb-8 mb-12">
          <h2 className="text-2xl font-serif text-[#1A1A1A]">Formations</h2>
        </div>

        <div className="space-y-6">
          {cvData.education.map((edu) => (
            <div key={edu.id} className="border-b border-[#1A1A1A]/20 pb-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-3 text-xs font-mono text-[#073925]">{edu.period}</div>
              <div className="md:col-span-9 space-y-1">
                <h3 className="text-lg font-serif text-[#1A1A1A]">{edu.degree}</h3>
                <p className="text-xs text-[#1A1A1A]/70">{edu.school} ({edu.location})</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}