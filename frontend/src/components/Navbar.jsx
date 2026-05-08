import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';

export const Navbar = ({ onBookClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Hjem", href: "#hjem" },
    { name: "Behandlinger", href: "#behandlinger" },
    { name: "Priser", href: "#priser" },
    { name: "Om oss", href: "#om-oss" },
    { name: "Galleri", href: "#galleri" },
    { name: "Kontakt", href: "#kontakt" },
  ];

  const scrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border transition-all duration-300">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* Replace with actual logo image later if needed */}
            <span className="font-serif text-2xl font-semibold text-primary">{salonConfig.salonName}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={onBookClick}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
            >
              Bestill time
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col space-y-4">
            {links.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-medium text-foreground py-2"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-background/95 backdrop-blur-md border-t border-border z-40">
        <button 
          onClick={onBookClick}
          className="w-full bg-primary text-primary-foreground py-3.5 rounded-md text-base font-medium shadow-md flex justify-center items-center"
        >
          Bestill time
        </button>
      </div>
    </>
  );
};
