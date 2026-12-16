import React from 'react';
import { cvData } from '../data/cvData';

export default function Skills() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="border-b border-[#1A1A1A] pb-8 mb-12">
        <p className="text-xs tracking-widest text-[#073925] font-mono mb-2">04. COMPÉTENCES</p>
        <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A]">Index Technique</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {cvData.skills.map((group, idx) => (
          <div key={idx} className="border border-[#1A1A1A] p-8 bg-[#EFECE6]/50">
            <h2 className="text-xs font-mono uppercase tracking-widest border-b border-[#1A1A1A] pb-3 mb-6 text-[#073925]">
              {group.category}
            </h2>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-sm font-serif border border-[#1A1A1A]/30 bg-[#F8F7F4] px-4 py-2 text-[#1A1A1A]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}