/** Sayt parametrləri — Cyber Tribe. */
export const siteConfig = {
  name: "Cyber Tribe",
  tagline: "Oyun Mərkəzi",
  /** WhatsApp — eyni mobil nömrə */
  whatsappDigits: "994514662282",
  whatsappPrefillMessage:
    "Salam! Cyber Tribe-dən yer bron etmək / məlumat almaq istəyirəm.",
  phoneDisplay: "+994 51 466 22 82",
  /** tel: üçün (mobil klik) */
  phoneTel: "+994514662282",
  workingHours: "10:00 – 06:00",
  discordUrl: "https://discord.gg/dhYV3WsNsq",
  menuUrl:
    "https://cybertribegaming.clopos.menu/az/1/products?fbclid=PAZnRzaARJdnlleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAaehLCYNzNqswMmy6wzPx3XWuE2SSNlF4QUFFWI7odiHL7pMaQ7Y0l-mk9UeCQ_aem_CwSGRPU7IkXN_GntBf4Z3A",
  addressLines: [
    "Səməd Vurğun 130",
    "Sumqayıt (1 mkr.)",
  ],
  instagramUrl: "https://www.instagram.com/cybertribegaming?igsh=YWdma3N3c3Vuc3Nt",
  tiktokUrl: "https://www.tiktok.com/@cybertribegaming?_r=1&_t=ZS-95UzgHV7CU9",
  /** Brauzerdə / mobil Google Maps tətbiqində açılır */
  mapsOpenUrl:
    "https://maps.app.goo.gl/1C7esb2LWm5m59gA8?g_st=ipc",
  /** iframe üçün — ünvan əsaslı embed (qısa keçid iframe-də etibarlı işləməyə bilər) */
  mapsEmbedUrl:
    "https://www.google.com/maps?q=S%C9%99m%C9%99d+Vur%C4%9Fun+130%2C+Sumqay%C4%B1t%2C+Az%C9%99rbaycan&hl=az&output=embed",
  /** Məkan tutumu */
  venueStats: {
    pcCount: 34,
    ps5Count: 3,
    bootcampCount: 2,
  },
} as const;

export function getWhatsAppBronLink(): string {
  const text = encodeURIComponent(siteConfig.whatsappPrefillMessage);
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${text}`;
}
