export const contact = {
  address: "Nife6 Building, 35, 12 B Street, Dubai, United Arab Emirates",
  phones: [
    { label: "Sales Manager", display: "+971 55 984 3763", tel: "+971559843763" },
    { label: "Marketing Executive", display: "+971 55 426 8200", tel: "+971554268200" },
    { label: "Office", display: "+971 4 250 3997", tel: "+97142503997" },
  ],
  // Add mabcsllc3@gmail.com only if the client confirms it should be public
  emails: ["info@mabcsllc.com"],
  whatsapp: "971559843763", // confirm which number receives WhatsApp
  whatsappMessage: "Hello MABCS, I would like to request a quotation.",
  mapEmbedUrl: "", // paste the Google Maps embed src once the client confirms
};

export const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;