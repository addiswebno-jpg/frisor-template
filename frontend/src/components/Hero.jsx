import React from 'react';
import { salonConfig } from '../config/salonConfig';

export const Hero = ({ onBookClick }) => {
  return (
    <section id="hjem" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={salonConfig.heroImage} 
          alt="Salon interior" 
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-background/90 via-background/40 to-black/20"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="max-w-2xl text-white">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight drop-shadow-md">
            Din frisør i {salonConfig.city}
          </h1>
          <p className="text-lg sm:text-xl font-light mb-10 opacity-90 max-w-lg leading-relaxed drop-shadow-sm">
            {salonConfig.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onBookClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-md text-base font-medium transition-all shadow-lg flex-1 sm:flex-none text-center"
            >
              Bestill time
            </button>
            <button 
              onClick={() => {
                document.getElementById('priser')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-md text-base font-medium transition-all flex-1 sm:flex-none text-center"
            >
              Se priser
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
