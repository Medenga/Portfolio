import React from 'react';
import { cvData } from '../data/cvData';

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="border-b border-[#1A1A1A] pb-8 mb-12">
        <p className="text-xs tracking-widest text-[#073925] font-mono mb-2">05. PROJETS</p>
        <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A]">Sélection de Réalisations</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cvData.projects.map((project) => (
          <article key={project.id} className="border border-[#1A1A1A] p-6 flex flex-col justify-between bg-[#F8F7F4]">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-[#1A1A1A]/20 pb-2 text-xs font-mono text-[#073925]">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h2 className="text-2xl font-serif text-[#1A1A1A]">{project.title}</h2>
              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed">{project.description}</p>
            </div>

            <div className="pt-6 border-t border-[#1A1A1A]/20 mt-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="text-xs bg-[#EFECE6] px-2 py-1 text-[#1A1A1A]/80">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4 text-xs tracking-widest">
                <a href={project.link} target="_blank" rel="noreferrer" className="underline hover:text-[#073925]">
                  VOIR LE SITE
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="underline hover:text-[#073925]">
                  CODE
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}