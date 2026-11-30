/* ===== STA Drip: business configuration. Edit here; no other file needs touching for facts.
   confirmed:false = taken from public listings (Tripadvisor / Google Maps) or the brief, awaiting management sign-off. ===== */
window.SITE = {
  name: 'STA Drip Restaurant & Cafe',
  url: 'https://stadrip.example',              // run: node scripts/set-domain.js https://your-real-domain  (updates every file)
  phone: { display: '+256 702 016849', e164: '+256702016849' },
  whatsapp: { number: '256702016849', confirmed: false },  // set confirmed:true once management verifies WhatsApp on this number
  address: { line: 'Kasana, Luweero', country: 'Uganda', landmark: 'STABEX Fuel Station' },
  geo: { lat: 0.823758, lng: 32.502213, confirmed: false },  // from Tripadvisor; verify on site
  maps: { listing: 'https://maps.app.goo.gl/iXEWZXT1U2yZimnK6?g_st=ac' },
  hours: { display: '', confirmed: false },  // e.g. 'Mon to Sun, 7am to 10pm'. Not published until confirmed:true
  social: { /* instagram:'https://...', facebook:'https://...' (verified links only) */ },
  /* Images: set src to a file in assets/img/ (e.g. 'assets/img/exterior.jpg') once the restaurant authorises it. */
  images: {
    hero:  { src: 'assets/img/19.jpg', alt: 'STA Drip Restaurant & Cafe beside the STABEX Fuel Station, Kasana', label: 'exterior, wide landscape for the full-bleed hero' },
    about: { src: 'assets/img/9.jpg', alt: 'Dining room at STA Drip', label: 'interior, wide shot of the dining room' },
    about2:{ src: 'assets/img/2.jpg', alt: 'A served meal at STA Drip', label: 'a plated meal, close up (square)' },
    exp1:  { src: 'assets/img/16.jpg', alt: 'Guests at a table at STA Drip', label: 'breakfast at the table (portrait)' },
    exp2:  { src: 'assets/img/18.jpg', alt: 'A served meal at STA Drip', label: 'lunch plate (portrait)' },
    exp3:  { src: 'assets/img/13.jpg', alt: 'Evening dining at STA Drip', label: 'evening table (portrait)' },
    g1: { src: 'assets/img/3.jpg', alt: 'STA Drip exterior', label: 'exterior' },
    g2: { src: 'assets/img/5.jpg', alt: 'STA Drip dining room', label: 'interior' },
    g3: { src: 'assets/img/15.jpg', alt: 'A main meal at STA Drip', label: 'main meal' },
    g4: { src: 'assets/img/4.jpg', alt: 'A drink at STA Drip', label: 'drink' },
    g5: { src: 'assets/img/20.jpg', alt: 'Coffee at STA Drip', label: 'coffee' },
    g6: { src: 'assets/img/8.jpg', alt: 'Table setting at STA Drip', label: 'table detail' },
    g7: { src: 'assets/img/6.jpg', alt: 'Evening atmosphere at STA Drip', label: 'evening atmosphere (wide)' }
  }
};
