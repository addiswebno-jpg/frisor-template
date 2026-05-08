import React from 'react';
import { salonConfig } from '../config/salonConfig';

export const AboutTeam = ({ onBookClick }) => {
  return (
    <section id="om-oss" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-serif text-4xl mb-6 text-foreground">Om {salonConfig.salonName}</h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {salonConfig.about.philosophy}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {salonConfig.about.vibe}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {salonConfig.teamMembers.map((member) => (
            <div key={member.id} className="bg-card rounded-xl overflow-hidden border border-border shadow-sm flex flex-col group">
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl text-foreground">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{member.bio}</p>
                
                <div className="space-y-4 mt-auto">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2">Spesialiteter</p>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((spec, i) => (
                        <span key={i} className="text-xs bg-secondary px-2 py-1 rounded-sm text-foreground/80">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    onClick={onBookClick}
                    className="w-full mt-4 py-2.5 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md text-sm font-medium transition-colors"
                  >
                    Bestill hos {member.name.split(' ')[0]}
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
