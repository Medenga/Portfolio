import React, { useState } from 'react';
import { cvData } from '../data/cvData';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className=" pb-6">
        <p className="text-xs tracking-widest text-[#073925] font-mono mb-2">06. CONTACT</p>
        <h1 className="text-3xl md:text-5xl font-serif text-[#1A1A1A]">Engager une Conversation</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-6 m-auto">
          <p className="text-xs text-[#1A1A1A]/80 leading-relaxed">
            Disponible pour des projets en freelance, des opportunités de collaboration ou simplement pour échanger autour du web et du design.
          </p>
          <div className="space-y-2 text-sm border-t border-[#1A1A1A]/20 pt-6">
            <p className="font-serif text-lg">{cvData.profile.email}</p>
            <p className="text-xs text-[#1A1A1A]/70">{cvData.profile.phone}</p>
            <p className="text-xs text-[#1A1A1A]/70">{cvData.profile.location}</p>
          </div>
        </div>

        <div className="md:col-span-7  p-2">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <h2 className="text-2xl font-serif text-[#1A1A1A]">Message Transmis</h2>
              <p className="text-sm text-[#1A1A1A]/80">Merci pour votre intérêt. Je vous répondrai dans les meilleurs délais.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs tracking-widest font-mono text-[#1A1A1A] mb-2 uppercase">Nom complet</label>
                <input
                  type="text"
                  required
                  className="w-full bg-[#F8F7F4] border border-[#1A1A1A] p-1 text-sm focus:outline-none focus:border-[#073925]"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest font-mono text-[#1A1A1A] mb-2 uppercase">Adresse e-mail</label>
                <input
                  type="email"
                  required
                  className="w-full bg-[#F8F7F4] border border-[#1A1A1A] p-1 text-sm focus:outline-none focus:border-[#073925]"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest font-mono text-[#1A1A1A] mb-2 uppercase">Message</label>
                <textarea
                  rows="5"
                  required
                  className="w-full bg-[#F8F7F4] border border-[#1A1A1A] p-1 text-sm focus:outline-none focus:border-[#073925]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#1A1A1A] text-[#F8F7F4] py-3 text-xs tracking-widest hover:bg-[#073925] transition-colors"
              >
                ENVOYER LE MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}