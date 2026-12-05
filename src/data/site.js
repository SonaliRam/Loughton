export const siteInfo = {
  name: "Loughton Private GP",
  // clinic landline, shown in the footer and on the contact page
  phone: "020 4568 1751",
  phoneLink: "tel:+442045681751",
  // WhatsApp number, used by the floating button and the contact page
  whatsapp: "+44 204 568 1751",
  whatsappLink: "https://wa.me/442045681751",
  email: "enquiries@loughtonprivategp.co.uk",
  // shown in the footer, days not listed here are closed
  openingHours: [
    { day: "Monday", time: "09:00 am – 01:00 pm" },
    { day: "Tuesday", time: "02:30 pm – 06:30 pm" },
    { day: "Wednesday", time: "02:30 pm – 06:30 pm" },
    { day: "Thursday", time: "09:00 am – 06:30 pm" },
    { day: "Friday", time: "02:30 pm – 06:30 pm" },
    { day: "Saturday", time: "09:00 am – 12:30 pm" },
  ],
  // legal details shown at the bottom of the footer
  companyNumber: "15899630",
  // CQC location ID, checked on the CQC website
  cqcNumber: "1-30034020671",
  cqcUrl: "https://www.cqc.org.uk/location/1-30034020671",
  registeredAddress: "124 The Lindens, Loughton, IG10 3HU",
  address: [
    "110 High Road, Loughton, IG10 4HJ, next to Nationwide Bank,",
    "just 0.2 miles from Loughton Underground station,",
    "with pay-and-display parking at High Beech Car Park.",
  ],
};

export const navLinks = [
  { label: "Our Team", to: "/our-team" },
  { label: "Services", to: "/services" },
  { label: "Pricing", to: "/pricing" },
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

// social profile links shown in the footer
export const socialLinks = [
  { label: "Instagram", url: "https://www.instagram.com/loughtonprivategp" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61596670110921" },
];
