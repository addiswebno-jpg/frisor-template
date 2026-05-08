export const salonConfig = {
  salonName: "Aura Studio",
  city: "Oslo",
  tagline: "Personlig hårpleie, farge og styling – midt i hjertet av Oslo.",
  logoUrl: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=200&h=80",
  primaryColor: "30 15% 30%",
  secondaryColor: "40 15% 90%",
  phoneNumber: "+47 900 00 000",
  email: "post@aurastudio.no",
  streetAddress: "Bogstadveien 10",
  postalCode: "0355 Oslo",
  googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1999.6480748123!2d10.72583!3d59.9238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46416dd6!2sBogstadveien!5e0!3m2!1sno!2sno!4v1680000000000!5m2!1sno!2sno",
  openingHours: [
    { day: "Mandag", hours: "09:00 - 18:00" },
    { day: "Tirsdag", hours: "09:00 - 18:00" },
    { day: "Onsdag", hours: "09:00 - 19:00" },
    { day: "Torsdag", hours: "09:00 - 19:00" },
    { day: "Fredag", hours: "09:00 - 17:00" },
    { day: "Lørdag", hours: "10:00 - 15:00" },
    { day: "Søndag", hours: "Stengt" },
  ],
  calComBookingUrl: "https://cal.com/natnael-seifo-uhknjq/netttside-utvikling-demo",
  calComNamespace: "netttside-utvikling-demo",
  socialLinks: {
    instagram: "https://instagram.com/aurastudio",
    facebook: "https://facebook.com/aurastudio",
    tiktok: "https://tiktok.com/@aurastudio",
  },
  services: [
    {
      id: "klipp",
      name: "Klipp & Styling",
      shortDescription: "Klassiske og moderne frisyrer tilpasset din ansiktsform og livsstil.",
      image: "https://images.unsplash.com/photo-1761931403663-050fbd8fb4c8?auto=format&fit=crop&q=80&w=600",
      treatments: [
        { name: "Dameklipp inkl. vask og føn", duration: "60 min", price: 950 },
        { name: "Herreklipp", duration: "45 min", price: 750 },
        { name: "Barneklipp (opptil 12 år)", duration: "30 min", price: 500 },
        { name: "Luggklipp", duration: "15 min", price: 200 },
      ]
    },
    {
      id: "farge",
      name: "Farge & Striper",
      shortDescription: "Skreddersydde fargeteknikker, fra naturlig balayage til dype, rike toner.",
      image: "https://images.unsplash.com/photo-1707812343087-c9ff9e5abb43?auto=format&fit=crop&q=80&w=600",
      treatments: [
        { name: "Ettervekst", duration: "90 min", price: 1100 },
        { name: "Hel farge (kort hår)", duration: "120 min", price: 1400 },
        { name: "Hel farge (langt hår)", duration: "150 min", price: 1800 },
        { name: "Folie / Striper (fra)", duration: "150 min", price: 1900 },
        { name: "Balayage", duration: "180 min", price: 2500 },
      ]
    },
    {
      id: "pleie",
      name: "Pleie & Behandling",
      shortDescription: "Gjenoppbyggende kurer og hodebunnsmassasje for et sunt og glansfullt hår.",
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=600",
      treatments: [
        { name: "K18 Behandling", duration: "30 min", price: 650 },
        { name: "Dyprens og fuktighetskur", duration: "45 min", price: 800 },
        { name: "Hodebunnsmassasje inkl. maske", duration: "30 min", price: 550 },
      ]
    }
  ],
  priceListIntro: "Våre priser er veiledende. Endelig pris avhenger av hårmengde, tidsbruk og materialkostnader.",
  about: {
    philosophy: "Hos Aura Studio tror vi at vakkert hår starter med en sunn hodebunn og gode produkter. Vi tar oss god tid til å lytte til dine ønsker og gir deg profesjonell veiledning.",
    vibe: "Vår salong er en avslappende oase i en ellers hektisk hverdag. Len deg tilbake med en god kopp kaffe mens vi tar vare på håret ditt."
  },
  teamMembers: [
    {
      id: "1",
      name: "Sophie Larsen",
      role: "Seniorfrisør & Eier",
      bio: "Sophie har over 15 års erfaring fra bransjen og elsker å skape skreddersydde fargedesign.",
      specialties: ["Balayage", "Fargekorrigering", "Styling"],
      languages: ["Norsk", "Engelsk"],
      image: "https://images.unsplash.com/photo-1619718633303-3e73266c5b6c?auto=format&fit=crop&q=80&w=400",
      calComUrl: "" 
    },
    {
      id: "2",
      name: "Emilie Vik",
      role: "Frisør",
      bio: "Emilie er vår ekspert på herreklipp og kortere frisyrer. Hun holder seg alltid oppdatert på de nyeste trendene.",
      specialties: ["Herreklipp", "Pixie", "Farge"],
      languages: ["Norsk"],
      image: "https://images.unsplash.com/photo-1619718633401-5d6adaf88571?auto=format&fit=crop&q=80&w=400",
      calComUrl: ""
    },
    {
      id: "3",
      name: "Mia Hansen",
      role: "Juniorfrisør",
      bio: "Mia brenner for styling og oppsett. Hun gir deg den perfekte looken til bryllup eller fest.",
      specialties: ["Oppsett", "Brud", "Føn"],
      languages: ["Norsk", "Engelsk"],
      image: "https://images.unsplash.com/photo-1619718908820-5c1de14e0b7e?auto=format&fit=crop&q=80&w=400",
      calComUrl: ""
    }
  ],
  galleryImages: [
    { url: "https://images.unsplash.com/photo-1614020863825-28a0bb7e3c3c?auto=format&fit=crop&q=80&w=600", alt: "Beautiful brown hair texture", tag: "Farge" },
    { url: "https://images.unsplash.com/photo-1549236177-77e8271c34b6?auto=format&fit=crop&q=80&w=600", alt: "Elegant updo with accessories", tag: "Styling" },
    { url: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?auto=format&fit=crop&q=80&w=600", alt: "Blonde balayage", tag: "Balayage" },
    { url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600", alt: "Blonde hair model", tag: "Klipp" },
    { url: "https://images.unsplash.com/photo-1574015974293-817f0ebebb74?auto=format&fit=crop&q=80&w=600", alt: "Artistic B&W hair shot", tag: "Klipp" },
    { url: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&q=80&w=600", alt: "Red-haired model", tag: "Farge" }
  ],
  reviews: [
    { name: "Camilla S.", rating: 5, quote: "Fantastisk opplevelse! Sophie forstod akkurat hva jeg ønsket, og resultatet ble over forventning.", source: "Google" },
    { name: "Andreas T.", rating: 5, quote: "Alltid hyggelig atmosfære og perfekt herreklipp av Emilie. Anbefales på det sterkeste.", source: "Facebook" },
    { name: "Lina M.", rating: 5, quote: "Fikk brudeoppsett av Mia, og det satt hele kvelden. Følte meg så fin!", source: "Google" }
  ],
  heroImage: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=1920",
  googleReviewsUrl: "https://google.com"
};
