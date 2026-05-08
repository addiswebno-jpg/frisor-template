import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Prices } from './components/Prices';
import { AboutTeam } from './components/AboutTeam';
import { GalleryReviews } from './components/GalleryReviews';
import { Contact } from './components/Contact';
import { CalComEmbed } from './components/CalComEmbed';
import { Footer } from './components/Footer';
import { salonConfig } from './config/salonConfig';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    // Inject dynamic theme colors from config
    const root = document.documentElement;
    if (salonConfig.primaryColor) {
      root.style.setProperty('--primary', salonConfig.primaryColor.replace('hsl(', '').replace(')', ''));
    }
    if (salonConfig.secondaryColor) {
      root.style.setProperty('--secondary', salonConfig.secondaryColor.replace('hsl(', '').replace(')', ''));
    }
  }, []);

  // Function to handle booking clicks across the app
  const handleBookClick = () => {
    // If you want to use the popup embed from Cal.com, 
    // it will be triggered directly if data-cal-link is present.
    // So we can try to trigger the hidden button inside CalComEmbed
    // or just open in a new tab as fallback
    const triggerBtn = document.getElementById('cal-trigger-btn');
    if (triggerBtn) {
      triggerBtn.click();
    } else {
      window.open(salonConfig.calComBookingUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar onBookClick={handleBookClick} />
      
      <main>
        <Hero onBookClick={handleBookClick} />
        <Services onBookClick={handleBookClick} />
        <Prices onBookClick={handleBookClick} />
        <AboutTeam onBookClick={handleBookClick} />
        <GalleryReviews />
        <Contact onBookClick={handleBookClick} />
      </main>

      <Footer />
      
      {/* We mount the Cal.com embed component here to load the script */}
      <CalComEmbed />

      {/* A hidden button to trigger Cal.com popup globally */}
      <button 
        id="cal-trigger-btn"
        style={{ display: 'none' }}
        data-cal-namespace={salonConfig.calComNamespace}
        data-cal-link={salonConfig.calComBookingUrl.replace('https://cal.com/', '')}
        data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      >
        Trigger
      </button>
    </div>
  );
}

export default App;
