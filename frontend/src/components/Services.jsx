import React from 'react';
import { salonConfig } from '../config/salonConfig';
import { ArrowRight } from 'lucide-react';

export const Services = ({ onBookClick }) => {
  return (
    <section id="behandlinger" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl mb-4 text-foreground">Behandlinger</h2>
          <p className="text-muted-foreground text-lg">Vi tilbyr et bredt spekter av tjenester for å gi deg nøyaktig det resultatet du drømmer om.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {salonConfig.services.map((service) => (
            <div key={service.id} className="group bg-card rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-serif text-2xl mb-3 text-foreground">{service.name}</h3>
                <p className="text-muted-foreground mb-6 flex-1 leading-relaxed">{service.shortDescription}</p>
                <div className="mt-auto flex justify-between items-center pt-4 border-t border-border/50">
                  <button 
                    onClick={() => {
                      document.getElementById('priser')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm font-medium hover:text-primary transition-colors flex items-center group/btn"
                  >
                    Se priser <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
