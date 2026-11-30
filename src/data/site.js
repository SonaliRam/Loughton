export const siteInfo = {
  name: "Loughton Private GP",
  // clinic landline, shown in the footer and on the contact page
  phone: "020 4568 1751",
  phoneLink: "tel:+442045681751",
  // WhatsApp number, used by the floating button and the contact page
  whatsapp: "+44 7854 147292",
  whatsappLink: "https://wa.me/447854147292",
  email: "enquiries@loughtonprivategp.co.uk",
  // shown in the footer, days not listed here are closed
  openingHours: [
    { day: "Monday", time: "9am – 1pm" },
    { day: "Tuesday", time: "2.30pm – 6.30pm" },
    { day: "Wednesday", time: "2.30pm – 6.30pm" },
    { day: "Thursday", time: "2.30pm – 6.30pm" },
    { day: "Friday", time: "2.30pm – 6.30pm" },
  ],
  address: [
    "110 High Road, Loughton, IG10 4HJ, next to Nationwide Bank,",
    "just 0.2 miles from Loughton Underground station,",
    "with pay-and-display parking at High Beech Car Park.",
  ],
};

export const navLinks = [
  { label: "Our Team", to: "/our-team" },
  { label: "Services", to: "/services" },
  { label: "Booking", to: "/booking" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "FAQs", to: "/faqs" },
];

export const footerLinks = [
  { label: "About Us", to: "/about" },
  { label: "Our Team", to: "/our-team" },
  { label: "Booking", to: "/booking" },
  { label: "Contact", to: "/contact" },
  { label: "FAQs", to: "/faqs" },
];

// placeholder profile links, replace with the real URLs
export const socialLinks = [
  { label: "Instagram", url: "https://www.instagram.com/loughtonprivategp" },
  { label: "LinkedIn", url: "#" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61596670110921" },
];
