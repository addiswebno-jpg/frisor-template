import React from 'react';
import { salonConfig } from '../config/salonConfig';

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 pb-24 md:pb-16 border-t border-primary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl font-bold mb-4">{salonConfig.salonName}</h3>
            <p className="text-primary-foreground/80 text-sm mb-6 leading-relaxed">
              {salonConfig.tagline}
            </p>
            <div className="flex space-x-4">
              <a href={salonConfig.socialLinks.instagram} className="text-primary-foreground/80 hover:text-white transition-colors">
                IG
              </a>
              <a href={salonConfig.socialLinks.facebook} className="text-primary-foreground/80 hover:text-white transition-colors">
                FB
              </a>
              <a href={salonConfig.socialLinks.tiktok} className="text-primary-foreground/80 hover:text-white transition-colors">
                TT
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Meny</h4>
            <ul className="space-y-3">
              <li><a href="#hjem" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Hjem</a></li>
              <li><a href="#behandlinger" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Behandlinger</a></li>
              <li><a href="#priser" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Priser</a></li>
              <li><a href="#om-oss" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Om oss</a></li>
              <li><a href="#kontakt" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Kontakt</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>{salonConfig.streetAddress}</li>
              <li>{salonConfig.postalCode} {salonConfig.city}</li>
              <li className="pt-2"><a href={`tel:${salonConfig.phoneNumber}`} className="hover:text-white">{salonConfig.phoneNumber}</a></li>
              <li><a href={`mailto:${salonConfig.email}`} className="hover:text-white">{salonConfig.email}</a></li>
            </ul>
          </div>

          {/* Booking CTA */}
          <div>
             <h4 className="font-semibold text-lg mb-4">Bestilling</h4>
             <p className="text-sm text-primary-foreground/80 mb-4">
               Avbestilling må gjøres senest 24 timer før oppsatt time.
             </p>
             <button 
                onClick={() => {
                  const btn = document.getElementById('cal-trigger-btn') || document.querySelector('[data-cal-link]');
                  if(btn) btn.click();
                  else window.open(salonConfig.calComBookingUrl, '_blank');
                }}
                className="bg-background text-foreground hover:bg-background/90 px-6 py-2.5 rounded-md text-sm font-medium transition-colors w-full sm:w-auto"
              >
                Bestill time
              </button>
          </div>

        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} {salonConfig.salonName}. Alle rettigheter reservert.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-foreground">Personvern</a>
            <a href="#" className="hover:text-primary-foreground">Informasjonskapsler</a>
            <span>Org.nr: 999 999 999</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
