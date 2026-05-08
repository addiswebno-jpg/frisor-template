import React from 'react';
import { salonConfig } from '../config/salonConfig';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact = ({ onBookClick }) => {
  return (
    <section id="kontakt" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="font-serif text-4xl mb-8 text-foreground">Kontakt & Åpningstider</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary mr-4 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Besøksadresse</h4>
                  <p className="text-muted-foreground">{salonConfig.streetAddress}</p>
                  <p className="text-muted-foreground">{salonConfig.postalCode}</p>
                  <a href="#" className="text-sm text-primary hover:underline mt-2 inline-block">Finn veien</a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-primary mr-4 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">Telefon</h4>
                  <a href={`tel:${salonConfig.phoneNumber.replace(/\s+/g, '')}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {salonConfig.phoneNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-primary mr-4 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">E-post</h4>
                  <a href={`mailto:${salonConfig.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {salonConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-primary mr-4 mt-1" />
                <div className="w-full">
                  <h4 className="font-medium text-foreground mb-3">Åpningstider</h4>
                  <div className="space-y-2">
                    {salonConfig.openingHours.map((oh, i) => (
                      <div key={i} className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-muted-foreground">{oh.day}</span>
                        <span className="font-medium text-foreground">{oh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="pt-6">
                <button 
                  onClick={onBookClick}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-md text-base font-medium shadow-sm hover:opacity-90 transition-opacity w-full sm:w-auto"
                >
                  Bestill time nå
                </button>
              </div>

            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto rounded-xl overflow-hidden shadow-sm border border-border">
            <iframe 
              src={salonConfig.googleMapsUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};
