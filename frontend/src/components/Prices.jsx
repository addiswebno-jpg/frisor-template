import React from 'react';
import { salonConfig } from '../config/salonConfig';

export const Prices = ({ onBookClick }) => {
  return (
    <section id="priser" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-4 text-foreground">Priser</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{salonConfig.priceListIntro}</p>
        </div>

        <div className="space-y-12">
          {salonConfig.services.map((category) => (
            <div key={category.id} className="bg-card rounded-xl p-6 md:p-10 shadow-sm border border-border/50">
              <h3 className="font-serif text-2xl mb-6 text-foreground border-b border-border pb-4">{category.name}</h3>
              <div className="space-y-4">
                {category.treatments.map((treatment, idx) => (
                  <div key={idx} className="flex justify-between items-baseline group">
                    <div className="flex-1">
                      <h4 className="text-base font-medium text-foreground">{treatment.name}</h4>
                      <p className="text-sm text-muted-foreground mt-0.5">{treatment.duration}</p>
                    </div>
                    <div className="border-b border-dotted border-border/60 flex-1 mx-4 group-hover:border-primary/40 transition-colors hidden sm:block"></div>
                    <div className="text-right">
                      <span className="font-semibold text-foreground whitespace-nowrap">fra kr {treatment.price},-</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={onBookClick}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-md text-base font-medium shadow-sm hover:opacity-90 transition-opacity"
          >
            Finn ledig tid
          </button>
        </div>
      </div>
    </section>
  );
};
