import React from 'react';
import { salonConfig } from '../config/salonConfig';
import { Star } from 'lucide-react';

export const GalleryReviews = () => {
  return (
    <section id="galleri" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        
        {/* Gallery */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl mb-4 text-foreground">Galleri</h2>
            <p className="text-muted-foreground">Et utvalg av vårt arbeid. La deg inspirere!</p>
          </div>
          
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {salonConfig.galleryImages.map((img, idx) => (
              <div key={idx} className="break-inside-avoid rounded-lg overflow-hidden group relative">
                <img 
                  src={img.url} 
                  alt={img.alt} 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium tracking-wide border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
                    {img.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a 
              href={salonConfig.socialLinks.instagram} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center text-primary font-medium hover:underline"
            >
              Se mer på Instagram →
            </a>
          </div>
        </div>

        {/* Reviews */}
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl mb-10 text-center text-foreground">Hva våre kunder sier</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {salonConfig.reviews.map((review, idx) => (
              <div key={idx} className="bg-card p-8 rounded-xl shadow-sm border border-border relative">
                <div className="flex text-primary mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" className="text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-foreground italic mb-6">"{review.quote}"</p>
                <div className="mt-auto">
                  <p className="font-medium text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">Kilde: {review.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
